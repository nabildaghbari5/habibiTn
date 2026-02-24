package com.habibi.dto.prestataire.questionFreq;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Représente la définition d'une question (référentiel).
 * Utilisé dans CategoryDefinitionDto pour construire le formulaire dynamique.
 */
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class QuestionDefinitionDto {

    private String id;
    private String label;
    private String type; // "text" ou "yesno"
}
