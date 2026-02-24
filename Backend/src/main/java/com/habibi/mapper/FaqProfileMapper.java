package com.habibi.mapper;

import com.habibi.dto.prestataire.questionFreq.*;
import com.habibi.model.prestataire.questionFreq.*;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

/**
 * Mapper manuel entre entités JPA et DTOs.
 *
 * Choix délibéré : pas de MapStruct ici pour garder le contrôle total
 * sur la logique de fusion questions/réponses (questionsWithAnswers).
 */
@Component
public class FaqProfileMapper {

    /**
     * Construit le FaqProfileResponseDto en fusionnant :
     * - les questions définies pour la catégorie (référentiel)
     * - les réponses effectives du prestataire
     *
     * Les questions sans réponse sont incluses avec value = null,
     * ce qui permet au frontend d'afficher le formulaire pré-rempli
     * même si certaines questions n'ont pas encore de réponse.
     */
    // toResponseDto reçoit la Category en paramètre — plus de navigation via PrestataireProfile
    public FaqProfileResponseDto toResponseDto(PrestataireFaqProfile profile, Category category) {

        Map<String, QuestionAnswer> answersByQuestionId = profile.getAnswers()
                .stream()
                .collect(Collectors.toMap(
                        a -> a.getQuestionDefinition().getId(),
                        Function.identity()
                ));

        List<QuestionWithAnswerDto> questionsWithAnswers = category.getQuestions()
                .stream()
                .map(def -> {
                    QuestionAnswer answer = answersByQuestionId.get(def.getId());
                    return QuestionWithAnswerDto.builder()
                            .questionId(def.getId())
                            .label(def.getLabel())
                            .type(def.getType().name().toLowerCase())
                            .value(answer != null ? answer.getValue() : null)
                            .build();
                })
                .collect(Collectors.toList());

        List<ServiceDto> selectedServices = profile.getSelectedServices()
                .stream()
                .map(s -> ServiceDto.builder()
                        .id(s.getId())
                        .name(s.getName())
                        .build())
                .collect(Collectors.toList());

        return FaqProfileResponseDto.builder()
                .id(profile.getId())
                .minPrice(profile.getMinPrice())
                .maxPrice(profile.getMaxPrice())
                .categoryId(category.getId())
                .selectedServices(selectedServices)
                .questionsWithAnswers(questionsWithAnswers)
                .build();
    }

    /**
     * Construit le CategoryDefinitionDto à partir de la catégorie.
     */
    public CategoryDefinitionDto toCategoryDefinitionDto(Category category) {

        List<ServiceDto> availableServices = category.getServices()
                .stream()
                .map(s -> ServiceDto.builder()
                        .id(s.getId())
                        .name(s.getName())
                        .build())
                .collect(Collectors.toList());

        List<QuestionDefinitionDto> questions = category.getQuestions()
                .stream()
                .map(q -> QuestionDefinitionDto.builder()
                        .id(q.getId())
                        .label(q.getLabel())
                        .type(q.getType().name().toLowerCase())
                        .build())
                .collect(Collectors.toList());

        return CategoryDefinitionDto.builder()
                .categoryId(category.getId())
                .categoryLabel(category.getLabel())
                .availableServices(availableServices)
                .questions(questions)
                .build();
    }
}