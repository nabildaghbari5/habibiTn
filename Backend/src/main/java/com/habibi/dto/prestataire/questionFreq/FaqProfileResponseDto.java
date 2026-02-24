package com.habibi.dto.prestataire.questionFreq;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FaqProfileResponseDto {

    private Integer id;
    private BigDecimal minPrice;
    private BigDecimal maxPrice;
    private String categoryId;
    private List<ServiceDto> selectedServices;
    private List<QuestionWithAnswerDto> questionsWithAnswers;
}