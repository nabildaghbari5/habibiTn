package com.habibi.authController;

import com.habibi.model.ClientRole;
import com.habibi.model.Role;
import jakarta.validation.constraints.*;
import lombok.*;

@Builder
@Getter
@Setter
@NoArgsConstructor        // ✅ constructeur vide requis pour Jackson
@AllArgsConstructor       // optionnel mais recommandé pour @Builder
public class AuthenticationRequest {
    @NotBlank
    private String login; // email OU phone

    private String password; // optionnel pour client

    @NotNull
    private Role userType; // CLIENT | PRESTATAIRE
}


