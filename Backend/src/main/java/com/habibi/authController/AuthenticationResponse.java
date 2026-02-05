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
    private Integer id;
    private String fullName;
    private String email;
    private String phoneNumber;
    private Role role ;

  }