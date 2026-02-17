package com.habibi.dto.prestataire;


import com.habibi.model.prestataire.MediaType;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@RequiredArgsConstructor
public class PhotosVideosResponse {
    private Integer id;
    private MediaType type; // PHOTO ou VIDEO
    private byte[] url; // contenu binaire du fichier


    public PhotosVideosResponse(Integer id, MediaType type ,  byte[] fileBytes )  {
      this.id=id ;
      this.type=type ;
      this.url=fileBytes;
    }
}
