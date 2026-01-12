package com.habibi.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PrestataireProfileDto {

    private Integer userId;
    private String fullName;
    private String email;
    private String phoneNumber;
    private String businessName;
    private String category;
}