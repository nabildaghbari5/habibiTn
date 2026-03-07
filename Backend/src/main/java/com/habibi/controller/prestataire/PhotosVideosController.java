package com.habibi.controller.prestataire;

import com.habibi.dto.prestataire.PhotosVideosDto;
import com.habibi.dto.prestataire.PhotosVideosResponse;
import com.habibi.service.PhotosVideosService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("api/photos_videos")
@RequiredArgsConstructor
public class PhotosVideosController {

      public final PhotosVideosService photosVideosService;

    @PostMapping(value = "/uplaod" , consumes =  "multipart/form-data")
    public ResponseEntity<List<PhotosVideosDto>> uplaodDocuments(@RequestPart List<MultipartFile> documents){
      List<PhotosVideosDto> response = photosVideosService.upload(documents);
      return ResponseEntity.ok(response) ;
    }

    @GetMapping("/me")
    public ResponseEntity< List<PhotosVideosResponse>> getDocumentsPrestataires() {

        List<PhotosVideosResponse> response = photosVideosService.getDocumentsPrestataires();

        return ResponseEntity.ok(response);
    }

    @GetMapping("/prestataire/{id}")
    public ResponseEntity< List<PhotosVideosResponse>> findByPrestataireId(@PathVariable Integer id) {

        List<PhotosVideosResponse> response = photosVideosService.findByPrestataireId(id);

        return ResponseEntity.ok(response);
    }



}
