package com.habibi.authController;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.habibi.model.Role;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;
@Getter
@Setter
@Builder
public class AuthenticationResponse {
    private String token ;
    @JsonProperty("refresh_token")
    private String refreshToken;
    private Integer id;
    private String firstname;
    private String lastname;
    private String email;
    private Role role ;

  }