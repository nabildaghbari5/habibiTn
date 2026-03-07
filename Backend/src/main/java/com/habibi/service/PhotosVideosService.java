package com.habibi.service;

import com.habibi.dto.prestataire.PhotosVideosDto;
import com.habibi.dto.prestataire.PhotosVideosResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface PhotosVideosService {
    List<PhotosVideosDto> upload(List<MultipartFile> documents);

    List<PhotosVideosResponse> getDocumentsPrestataires();

    List<PhotosVideosResponse> findByPrestataireId(Integer id);
}
