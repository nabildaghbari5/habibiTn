package com.habibi.file;


import jakarta.annotation.Nonnull;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.InputStreamResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@Service
@Slf4j
@RequiredArgsConstructor
public class FileStorageService {

    @Value("${application.file.uploads.photos-output-path}")
    public String fileUploadPath;

    /**
     * Sauvegarde un fichier uploadé et retourne le chemin relatif
     */
    public String saveFile(
            @Nonnull MultipartFile sourceFile,
            @Nonnull Integer userId,
            @Nonnull String fileType
    ) throws IOException {
        String safeFileName = generateSafeFileName(sourceFile.getOriginalFilename());
        String subPath = "users" + File.separator + userId + File.separator + fileType;
        Path targetFolder = Paths.get(fileUploadPath, subPath);

        // création du dossier si nécessaire
        if (!Files.exists(targetFolder)) {
            Files.createDirectories(targetFolder);
        }

        Path targetFile = targetFolder.resolve(safeFileName);

        // copie par flux (mémoire minimale)
        try (InputStream inputStream = sourceFile.getInputStream()) {
            Files.copy(inputStream, targetFile);
        }

        log.info("File saved to: {}", targetFile);
        // on retourne le chemin **relatif** pour plus de flexibilité
        return subPath + File.separator + safeFileName;
    }

    /**
     * Renvoie le fichier en streaming pour l'utilisateur
     */
    public ResponseEntity<Resource> serveFile(@Nonnull String relativePath) throws IOException {
        Path filePath = Paths.get(fileUploadPath, relativePath);

        if (!Files.exists(filePath)) {
            log.warn("File not found: {}", filePath);
            return ResponseEntity.notFound().build();
        }

        InputStreamResource resource = new InputStreamResource(Files.newInputStream(filePath));

        String contentType = Files.probeContentType(filePath);
        if (contentType == null) contentType = MediaType.APPLICATION_OCTET_STREAM_VALUE;

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filePath.getFileName() + "\"")
                .contentType(MediaType.parseMediaType(contentType))
                .body(resource);
    }

    /**
     * Génère un nom de fichier unique et sécurisé pour éviter collisions et injections
     */
    private String generateSafeFileName(String originalFileName) {
        String extension = "";
        if (originalFileName != null && originalFileName.contains(".")) {
            extension = originalFileName.substring(originalFileName.lastIndexOf(".")).toLowerCase();
        }
        // UUID pour éviter collisions et noms dangereux
        return UUID.randomUUID() + extension;
    }
}