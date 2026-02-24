package com.habibi.dto.prestataire.questionFreq;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * DTO léger pour représenter un service disponible ou sélectionné.
 * NE PAS injecter l'entité Category ici — les DTOs ne doivent jamais
 * contenir d'entités JPA (risque de sérialisation infinie + couplage fort).
 */
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ServiceDto {

    private Integer id;
    private String name;
}