package com.habibi.dto.prestataire;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PromotionsDto {
    private Integer id;
    private String discountDescription;
    private String discountPercentage;
    private String description;
}