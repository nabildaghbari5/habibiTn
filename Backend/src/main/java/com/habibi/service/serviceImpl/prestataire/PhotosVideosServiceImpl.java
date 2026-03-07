package com.habibi.service.serviceImpl.prestataire;

import com.habibi.dto.prestataire.PhotosVideosDto;
import com.habibi.dto.prestataire.PhotosVideosResponse;
import com.habibi.exception.NotFoundException;
import com.habibi.file.FileStorageService;
import com.habibi.file.FileUtils;
import com.habibi.mapper.PhotosVideosMapper;
import com.habibi.model.PrestataireProfile;
import com.habibi.model.prestataire.MediaType;
import com.habibi.model.prestataire.PhotosVideos;
import com.habibi.repository.PhotosVideosRepository;
import com.habibi.service.PhotosVideosService;
import com.habibi.service.serviceImpl.UserContextService;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PhotosVideosServiceImpl implements PhotosVideosService {
     public final PhotosVideosMapper photosVideosMapper ;
     public final PhotosVideosRepository photosVideosRepository ;
     private final FileStorageService fileStorageService;
     private final UserContextService userContextService;

    private MediaType resolveMediaType(MultipartFile file) {
        String contentType = file.getContentType();

        if (contentType == null) {
            throw new IllegalArgumentException("Type de fichier inconnu");
        }

        if (contentType.startsWith("image/")) {
            return MediaType.PHOTO;
        }

        if (contentType.startsWith("video/")) {
            return MediaType.VIDEO;
        }

        throw new IllegalArgumentException("Type de fichier non supporté : " + contentType);
    }


    @Override
    public List<PhotosVideosDto> upload(List<MultipartFile> documents) {
        if (documents == null || documents.isEmpty()) {
            throw new IllegalArgumentException("Aucun document fourni pour l'upload");
        }

        // 1️⃣ Récupérer le profil prestataire de l'utilisateur connecté
        PrestataireProfile prestataireProfile = userContextService.getCurrentPrestataireProfile();
        if (prestataireProfile == null) {
            throw new IllegalStateException("PrestataireProfile introuvable pour l'utilisateur connecté");
        }

        List<PhotosVideos> savedEntities = new ArrayList<>();

        for (MultipartFile doc : documents) {
            // 2️⃣ Sauvegarde du fichier via FileStorageService (chemin relatif)
            String relativePath;
            try {
                relativePath = fileStorageService.saveFile(doc, prestataireProfile.getId(), "Documents");
            } catch (IOException e) {
                continue; // passe au fichier suivant
            }
            MediaType mediaType = resolveMediaType(doc);
            // 3️⃣ Création de l'entité pour chaque fichier
            PhotosVideos entity = new PhotosVideos();
            entity.setType(mediaType);
            entity.setUrl(relativePath); // chemin relatif stocké en base
            entity.setPrestataireProfile(prestataireProfile);
            savedEntities.add(photosVideosRepository.save(entity));
        }

        // 4️⃣ Transformation en DTO
        return savedEntities.stream()
                .map(photosVideosMapper::toDTO)
                .toList();
    }

    @Override
    public List<PhotosVideosResponse> getDocumentsPrestataires() {
        PrestataireProfile prestataireProfile = userContextService.getCurrentPrestataireProfile();
        if (prestataireProfile == null) {
            throw new IllegalStateException("PrestataireProfile introuvable pour l'utilisateur connecté");
        }

        List<PhotosVideos> photosVideos = photosVideosRepository.findByPrestataireProfile(prestataireProfile);

        if (photosVideos.isEmpty()) {
            throw new EntityNotFoundException("Aucun document trouvé pour ce prestataire");
        }


        return mapToResponse(photosVideos);
    }

    @Override
    public List<PhotosVideosResponse> findByPrestataireId(Integer id) {
        if(id ==null){
           throw new IllegalArgumentException("Id not found" + id);
        }
        List<PhotosVideos> photosVideos = photosVideosRepository.findByPrestataireProfile_Id(id);

        return mapToResponse(photosVideos);
    }


    private List<PhotosVideosResponse> mapToResponse(List<PhotosVideos> phV) {

        String basePath = fileStorageService.fileUploadPath;
        List<PhotosVideosResponse> responses = new ArrayList<>();

        for (PhotosVideos pv : phV) {

            ResponseEntity<byte[]> fileBytes =
                    FileUtils.readFileAsBytes(basePath, pv.getUrl());

            if (fileBytes == null) {
                continue;
            }

            responses.add(new PhotosVideosResponse(pv.getId(), pv.getType() , fileBytes.getBody()));
        }

        return responses;
    }



}