package com.habibi.dto.prestataire.questionFreq;

import lombok.*;

import java.util.List;

/**
 * Retourné au frontend pour construire dynamiquement le formulaire.
 * Contient le référentiel complet de la catégorie du prestataire connecté :
 * liste des services disponibles + questions associées.
 */
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CategoryDefinitionDto {

    private String categoryId;
    private String categoryLabel;
    private List<ServiceDto> availableServices;
    private List<QuestionDefinitionDto> questions;
}