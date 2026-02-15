package com.habibi.dto.prestataire;

import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PrestataireLocalisationDto {

    private Integer id;
    private String address ;
    private String postalCode ;
    private String city ;
    private String region ;
}
