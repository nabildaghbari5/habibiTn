package com.habibi.dto.prestataire;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class InformationEntrepriseDto {
    private Integer id;
    @NotBlank
    private String contactPerson;

    @NotBlank
    private String phone1;

    private String phone2;

    private String website;

    @Email
    @NotBlank
    private String email;

    @NotBlank
    private String description;
}
