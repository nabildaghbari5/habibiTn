package com.habibi.dto.prestataire.questionFreq;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
@Builder
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class QuestionWithAnswerDto {

    private String questionId;
    private String label;
    private String type;  // "text" ou "yesno"
    private String value; // null si le prestataire n'a pas encore répondu
}