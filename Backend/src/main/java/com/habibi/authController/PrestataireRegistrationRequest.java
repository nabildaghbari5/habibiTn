package com.habibi.authController;

import jakarta.persistence.Column;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PrestataireRegistrationRequest {


    @NotBlank
    private String fullName;

    @NotBlank
    private String phoneNumber;

    @Email
    private String email;

    @NotBlank
    private String password;

    @NotBlank
    private String businessName;

    @NotBlank
    private String category;
}