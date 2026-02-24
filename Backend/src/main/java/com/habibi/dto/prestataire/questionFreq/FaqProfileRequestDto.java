package com.habibi.dto.prestataire.questionFreq;

import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
public class FaqProfileRequestDto {

    @DecimalMin(value = "0.0", inclusive = false, message = "Le prix minimum doit être positif")
    private BigDecimal minPrice;

    @DecimalMin(value = "0.0", inclusive = false, message = "Le prix maximum doit être positif")
    private BigDecimal maxPrice;

    @NotNull(message = "La liste des services sélectionnés est obligatoire")
    private List<Integer> selectedServiceIds;

    @Valid // Déclenche la validation en cascade sur chaque AnswerDto
    private List<AnswerDto> answers;
}