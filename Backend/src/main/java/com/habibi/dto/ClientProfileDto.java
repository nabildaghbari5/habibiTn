package com.habibi.dto;

import com.habibi.model.ClientRole;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ClientProfileDto {

    private Integer userId;
    private String fullName;
    private String phoneNumber;
    private String email;
    private Integer weddingYear;
    private Integer weddingMonth;
    private ClientRole clientRole;
}
