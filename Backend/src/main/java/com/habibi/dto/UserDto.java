package com.habibi.dto;

import com.habibi.model.Role;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserDto {

    private Integer id;
    private String fullName;
    private String phoneNumber;
    private Role role;
    private PrestataireProfileDto prestataireProfile;
    private ClientProfileDto clientProfile;
}