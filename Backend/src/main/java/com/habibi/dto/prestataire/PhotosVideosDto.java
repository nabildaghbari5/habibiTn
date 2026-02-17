package com.habibi.dto.prestataire;

import com.habibi.model.prestataire.MediaType;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PhotosVideosDto {
    private Integer id;
    private MediaType type; // PHOTO ou VIDEO
    private String url;

}
