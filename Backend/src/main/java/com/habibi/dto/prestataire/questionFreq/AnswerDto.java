package com.habibi.dto.prestataire.questionFreq;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AnswerDto {

    @NotBlank(message = "L'identifiant de la question est obligatoire")
    private String questionId;

    @Size(max = 1000, message = "La réponse ne peut pas dépasser 1000 caractères")
    private String value; // nullable : le prestataire peut ne pas répondre à toutes les questions
}