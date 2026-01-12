package com.habibi.authController;

import com.habibi.model.ClientRole;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ClientRegistrationRequest {

    @NotBlank
    private String fullName;

    @NotBlank
    private String phoneNumber;

    private Integer weddingYear;
    private Integer weddingMonth;

    @NotNull
    private ClientRole clientRole;
}