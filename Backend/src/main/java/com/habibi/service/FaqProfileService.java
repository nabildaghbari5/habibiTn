package com.habibi.service;

import com.habibi.dto.prestataire.questionFreq.CategoryDefinitionDto;
import com.habibi.dto.prestataire.questionFreq.FaqProfileRequestDto;
import com.habibi.dto.prestataire.questionFreq.FaqProfileResponseDto;

public interface FaqProfileService {

    /**
     * Retourne le profil FAQ complet du prestataire connecté.
     * Inclut pricing, services sélectionnés, et questions fusionnées avec réponses.
     */
    FaqProfileResponseDto getByCurrentPrestataire();

    /**
     * Crée ou met à jour le profil FAQ du prestataire connecté.
     * Opération idempotente : appeler deux fois avec les mêmes données
     * produit le même résultat.
     */
    FaqProfileResponseDto saveOrUpdate(FaqProfileRequestDto dto);

    /**
     * Retourne le référentiel de la catégorie du prestataire connecté.
     * Utilisé par le frontend au chargement du formulaire pour construire
     * dynamiquement les champs (services disponibles + questions).
     */
    CategoryDefinitionDto getCategoryDefinition();
}