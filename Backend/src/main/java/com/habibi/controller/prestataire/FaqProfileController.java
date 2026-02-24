package com.habibi.controller.prestataire;

import com.habibi.dto.prestataire.questionFreq.CategoryDefinitionDto;
import com.habibi.dto.prestataire.questionFreq.FaqProfileRequestDto;
import com.habibi.dto.prestataire.questionFreq.FaqProfileResponseDto;
import com.habibi.service.FaqProfileService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

/**
 * Controller REST pour la gestion du profil FAQ d'un prestataire.
 *
 * Sécurité : tous les endpoints nécessitent le rôle PRESTATAIRE.
 * L'identité du prestataire est résolue depuis le token JWT via UserContextService
 * (pas de prestataireId dans l'URL — évite les attaques IDOR).
 *
 * Endpoints :
 *   GET  /api/faq/profile            → Profil FAQ complet (pricing + services + réponses)
 *   PUT  /api/faq/profile            → Créer ou mettre à jour le profil FAQ
 *   GET  /api/faq/category-definition → Référentiel de la catégorie (pour le formulaire)
 */
@Slf4j
@RestController
@RequestMapping("/api/faq")
@RequiredArgsConstructor
public class FaqProfileController {

    private final FaqProfileService faqProfileService;

    // =========================================================================
    // GET /api/faq/profile
    // Retourne le profil FAQ complet du prestataire connecté
    // =========================================================================
    @GetMapping("/profile")
    public ResponseEntity<FaqProfileResponseDto> getProfile() {
        log.debug("GET /api/faq/profile");
        return ResponseEntity.ok(faqProfileService.getByCurrentPrestataire());
    }

    // =========================================================================
    // PUT /api/faq/profile
    // Crée ou met à jour le profil FAQ (upsert idempotent)
    // @Valid → déclenche la validation des contraintes sur FaqProfileRequestDto
    // =========================================================================
    @PutMapping("/profile")
    public ResponseEntity<FaqProfileResponseDto> saveOrUpdate(
            @Valid @RequestBody FaqProfileRequestDto dto) {
        log.debug("PUT /api/faq/profile");
        return ResponseEntity.ok(faqProfileService.saveOrUpdate(dto));
    }

    // =========================================================================
    // GET /api/faq/category-definition
    // Retourne le référentiel de la catégorie du prestataire connecté.
    // Appelé par le frontend au chargement du composant pour construire
    // dynamiquement les checkboxes de services et les champs de questions.
    // =========================================================================
    @GetMapping("/category-definition")
    public ResponseEntity<CategoryDefinitionDto> getCategoryDefinition() {
        log.debug("GET /api/faq/category-definition");
        return ResponseEntity.ok(faqProfileService.getCategoryDefinition());
    }
}