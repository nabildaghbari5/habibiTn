package com.habibi.file;

import lombok.extern.slf4j.Slf4j;
import org.apache.commons.lang3.StringUtils;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

@Slf4j
public class FileUtils {

    private FileUtils() {
        // Classe utilitaire
    }

    /**
     * Retourne le contenu du fichier sous forme de byte[] avec le bon type MIME
     * @param basePath chemin de base (ex: /opt/app/uploads)
     * @param relativePath chemin relatif du fichier (ex: users/12/Documents/uuid.png)
     */
    public static ResponseEntity<byte[]> readFileAsBytes(String basePath, String relativePath) {
        if (StringUtils.isBlank(relativePath) || StringUtils.isBlank(basePath)) {
            return ResponseEntity.badRequest().build();
        }

        Path filePath = Paths.get(basePath, relativePath);

        if (!Files.exists(filePath)) {
            log.warn("File not found: {}", filePath);
            return ResponseEntity.notFound().build();
        }

        try {
            byte[] data = Files.readAllBytes(filePath);
            String contentType = Files.probeContentType(filePath);
            if (contentType == null) contentType = MediaType.APPLICATION_OCTET_STREAM_VALUE;

            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + filePath.getFileName() + "\"")
                    .contentType(MediaType.parseMediaType(contentType))
                    .body(data);

        } catch (IOException e) {
            log.error("Error reading file {}", filePath, e);
            return ResponseEntity.internalServerError().build();
        }
    }
}
