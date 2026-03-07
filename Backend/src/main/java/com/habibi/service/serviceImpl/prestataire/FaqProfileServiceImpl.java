package com.habibi.service.serviceImpl.prestataire;

import com.habibi.dto.prestataire.questionFreq.AnswerDto;
import com.habibi.dto.prestataire.questionFreq.CategoryDefinitionDto;
import com.habibi.dto.prestataire.questionFreq.FaqProfileRequestDto;
import com.habibi.dto.prestataire.questionFreq.FaqProfileResponseDto;
import com.habibi.exception.ResourceNotFoundException;
import com.habibi.exception.ValidationException;
import com.habibi.mapper.FaqProfileMapper;
import com.habibi.model.PrestataireProfile;
import com.habibi.model.prestataire.questionFreq.*;
import com.habibi.repository.CategoryRepository;
import com.habibi.repository.CategoryServiceRepository;
import com.habibi.repository.FaqProfileRepository;
import com.habibi.repository.QuestionDefinitionRepository;
import com.habibi.service.FaqProfileService;
import com.habibi.service.serviceImpl.UserContextService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class FaqProfileServiceImpl implements FaqProfileService {

    private final UserContextService           userContextService;
    private final FaqProfileRepository         faqProfileRepository;
    private final QuestionDefinitionRepository questionDefinitionRepository;
    private final CategoryServiceRepository    categoryServiceRepository;
    private final CategoryRepository           categoryRepository;
    private final FaqProfileMapper             mapper;

    // =========================================================================
    // GET — Profil complet du prestataire connecté
    // =========================================================================

    @Override
    @Transactional(readOnly = true)
    public FaqProfileResponseDto getByCurrentPrestataire() {

        PrestataireProfile prestataireProfile = getCurrentPrestataireProfile();
       // Appel 1 : charge le profil + answers + questionDefinitions
        PrestataireFaqProfile profile = faqProfileRepository
                .findByPrestataireProfileIdWithAnswers(prestataireProfile.getId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Profil FAQ non trouvé pour le prestataire id=" + prestataireProfile.getId()
                ));
        // Appel 2 : charge selectedServices sur la MÊME instance
        // (Hibernate fusionne automatiquement car même id en session)
        faqProfileRepository.findByPrestataireProfileIdWithServices(prestataireProfile.getId());
        // category dans PrestataireProfile est un String (ex: "photographe")
        // → on charge l'entité Category complète depuis le repository
        Category category = loadCategory(prestataireProfile.getCategory());

        return mapper.toResponseDto(profile, category);
    }

    // =========================================================================
    // PUT — Créer ou mettre à jour (upsert idempotent)
    // =========================================================================

    @Override
    @Transactional
    public FaqProfileResponseDto saveOrUpdate(FaqProfileRequestDto dto) {

        PrestataireProfile prestataireProfile = getCurrentPrestataireProfile();
        String categoryId = prestataireProfile.getCategory();
        Category category = loadCategory(categoryId);

        validatePricing(dto);

        // Récupérer ou créer le profil
        PrestataireFaqProfile profile = faqProfileRepository
                .findByPrestataireProfileId(prestataireProfile.getId())
                .orElseGet(() -> {
                    PrestataireFaqProfile p = new PrestataireFaqProfile();
                    p.setPrestataireProfile(prestataireProfile);
                    return p;
                });

        // Pricing et services
        profile.setMinPrice(dto.getMinPrice());
        profile.setMaxPrice(dto.getMaxPrice());
        profile.setSelectedServices(
                resolveAndValidateServices(dto.getSelectedServiceIds(), categoryId)
        );

        // ✅ ÉTAPE CRITIQUE : sauvegarder le profil EN PREMIER
        // Cela génère l'ID en base → faq_profile_id sera non-null pour les réponses
        PrestataireFaqProfile savedProfile = faqProfileRepository.save(profile);
        faqProfileRepository.flush(); // Force l'INSERT immédiat, évite tout décalage

        // Maintenant que savedProfile.getId() != null → les QuestionAnswer peuvent référencer cet ID
        if (dto.getAnswers() != null && !dto.getAnswers().isEmpty()) {
            upsertAnswers(savedProfile, dto.getAnswers(), categoryId);
            faqProfileRepository.save(savedProfile); // Sauvegarde les réponses ajoutées
        }

        // Recharger avec JOIN FETCH pour la réponse complète
        PrestataireFaqProfile reloaded = faqProfileRepository
                .findByPrestataireProfileIdWithDetails(prestataireProfile.getId())
                .orElse(savedProfile);

        return mapper.toResponseDto(reloaded, category);
    }

    // =========================================================================
    // GET — Référentiel de la catégorie du prestataire connecté
    // =========================================================================

    @Override
    @Transactional(readOnly = true)
    public CategoryDefinitionDto getCategoryDefinition() {

        PrestataireProfile prestataireProfile = getCurrentPrestataireProfile();
        Category category = loadCategory(prestataireProfile.getCategory());

        log.debug("Référentiel catégorie chargé : {}", category.getId());
        return mapper.toCategoryDefinitionDto(category);
    }

    // =========================================================================
    // Méthodes privées
    // =========================================================================

    /**
     * ✅ CORRECTION 2 : méthode loadCategory() qui manquait dans la version précédente.
     *
     * Charge l'entité Category avec ses services et questions (JOIN FETCH)
     * à partir du String categoryId stocké dans PrestataireProfile.
     * Mutualisée entre les 3 méthodes publiques pour éviter la duplication.
     */
    private Category loadCategory(String categoryId) {
        if (categoryId == null || categoryId.isBlank()) {
            throw new IllegalStateException(
                    "Le prestataire connecté n'a pas de catégorie définie"
            );
        }
        return categoryRepository.findByIdWithDetails(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Catégorie introuvable : " + categoryId
                ));
    }

    /**
     * Récupère le PrestataireProfile de l'utilisateur connecté via le JWT.
     */
    private PrestataireProfile getCurrentPrestataireProfile() {
        PrestataireProfile profile = userContextService.getCurrentPrestataireProfile();
        if (profile == null) {
            throw new IllegalStateException(
                    "Aucun profil prestataire trouvé pour l'utilisateur connecté"
            );
        }
        return profile;
    }

    /**
     * Valide que minPrice <= maxPrice si les deux sont fournis.
     */
    private void validatePricing(FaqProfileRequestDto dto) {
        if (dto.getMinPrice() != null && dto.getMaxPrice() != null) {
            if (dto.getMinPrice().compareTo(dto.getMaxPrice()) > 0) {
                throw new ValidationException(
                        "Le prix minimum ne peut pas être supérieur au prix maximum"
                );
            }
        }
    }

    /**
     * Charge les services depuis la BDD et valide que :
     * 1. Tous les IDs existent bien en base
     * 2. Chaque service appartient à la catégorie du prestataire
     *
     * Empêche un photographe de sélectionner des services de traiteur.
     */
    private Set<CategoryService> resolveAndValidateServices(List<Integer> serviceIds,
                                                            String categoryId) {
        if (serviceIds == null || serviceIds.isEmpty()) {
            return new HashSet<>();
        }

        List<CategoryService> services = categoryServiceRepository.findAllById(serviceIds);

        // Vérifier que tous les IDs demandés existent en base
        if (services.size() != serviceIds.size()) {
            Set<Integer> foundIds = services.stream()
                    .map(CategoryService::getId)
                    .collect(Collectors.toSet());
            List<Integer> notFoundIds = serviceIds.stream()
                    .filter(id -> !foundIds.contains(id))
                    .collect(Collectors.toList());
            throw new ResourceNotFoundException(
                    "Services introuvables avec les ids : " + notFoundIds
            );
        }

        // Vérifier que tous les services appartiennent à la bonne catégorie
        List<Integer> invalidIds = services.stream()
                .filter(s -> !s.getCategory().getId().equals(categoryId))
                .map(CategoryService::getId)
                .collect(Collectors.toList());

        if (!invalidIds.isEmpty()) {
            throw new ValidationException(
                    "Les services suivants n'appartiennent pas à la catégorie '"
                            + categoryId + "' : " + invalidIds
            );
        }

        return new HashSet<>(services);
    }

    /**
     * Upsert des réponses :
     * - Question déjà répondue → mise à jour de la valeur
     * - Nouvelle question      → création de la ligne QuestionAnswer
     * - Validation : question doit appartenir à la catégorie du prestataire
     * - Validation : réponse yesno doit être "true" ou "false"
     */
    private void upsertAnswers(PrestataireFaqProfile profile,
                               List<AnswerDto> incomingAnswers,
                               String categoryId) {

        // Index des réponses existantes par questionId pour lookup O(1)
        Map<String, QuestionAnswer> existingByQuestionId = profile.getAnswers()
                .stream()
                .collect(Collectors.toMap(
                        a -> a.getQuestionDefinition().getId(),
                        Function.identity()
                ));

        for (AnswerDto dto : incomingAnswers) {

            QuestionDefinition def = questionDefinitionRepository
                    .findById(dto.getQuestionId())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Question inconnue : " + dto.getQuestionId()
                    ));

            // Sécurité : la question doit appartenir à la catégorie du prestataire
            if (!def.getCategory().getId().equals(categoryId)) {
                throw new ValidationException(
                        "La question '" + dto.getQuestionId()
                                + "' n'appartient pas à la catégorie '" + categoryId + "'"
                );
            }

            // Validation du type de réponse
            validateAnswerValue(def, dto.getValue());

            // Upsert : update si existe, sinon création
            QuestionAnswer answer = existingByQuestionId.get(dto.getQuestionId());
            if (answer == null) {
                answer = new QuestionAnswer(profile, def);
                profile.getAnswers().add(answer);
            }
            answer.setValue(dto.getValue());
        }
    }

    /**
     * Pour une question de type YESNO, la valeur doit être "true" ou "false".
     */
    private void validateAnswerValue(QuestionDefinition def, String value) {
        if (def.getType() == QuestionType.YESNO && value != null) {
            if (!"true".equals(value) && !"false".equals(value)) {
                throw new ValidationException(
                        "La question '" + def.getId() + "' est de type oui/non. "
                                + "Valeur attendue : 'true' ou 'false', valeur reçue : '" + value + "'"
                );
            }
        }
    }
}