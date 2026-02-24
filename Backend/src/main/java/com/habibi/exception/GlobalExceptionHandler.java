package com.habibi.exception;

import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

/**
 * Gestionnaire global des exceptions.
 * Intercepte toutes les exceptions non gérées localement et retourne
 * des réponses JSON structurées avec les codes HTTP appropriés.
 */
@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    // -------------------------------------------------------------------------
    // Erreur de validation @Valid (contraintes Jakarta Validation)
    // HTTP 400 Bad Request
    // -------------------------------------------------------------------------
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidationErrors(MethodArgumentNotValidException ex) {

        Map<String, String> fieldErrors = new HashMap<>();
        ex.getBindingResult().getAllErrors().forEach(error -> {
            String fieldName = ((FieldError) error).getField();
            fieldErrors.put(fieldName, error.getDefaultMessage());
        });

        ErrorResponse response = ErrorResponse.builder()
                .timestamp(LocalDateTime.now())
                .status(HttpStatus.BAD_REQUEST.value())
                .error("Erreur de validation")
                .message("Un ou plusieurs champs sont invalides")
                .fieldErrors(fieldErrors)
                .build();

        log.warn("Validation échouée : {}", fieldErrors);
        return ResponseEntity.badRequest().body(response);
    }

    // -------------------------------------------------------------------------
    // Erreur métier de validation (ValidationException)
    // HTTP 422 Unprocessable Entity
    // -------------------------------------------------------------------------
    @ExceptionHandler(ValidationException.class)
    public ResponseEntity<ErrorResponse> handleValidationException(ValidationException ex) {

        ErrorResponse response = ErrorResponse.builder()
                .timestamp(LocalDateTime.now())
                .status(HttpStatus.UNPROCESSABLE_ENTITY.value())
                .error("Erreur métier")
                .message(ex.getMessage())
                .build();

        log.warn("Erreur métier : {}", ex.getMessage());
        return ResponseEntity.unprocessableEntity().body(response);
    }

    // -------------------------------------------------------------------------
    // Ressource introuvable (ResourceNotFoundException)
    // HTTP 404 Not Found
    // -------------------------------------------------------------------------
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleResourceNotFound(ResourceNotFoundException ex) {

        ErrorResponse response = ErrorResponse.builder()
                .timestamp(LocalDateTime.now())
                .status(HttpStatus.NOT_FOUND.value())
                .error("Ressource introuvable")
                .message(ex.getMessage())
                .build();

        log.warn("Ressource non trouvée : {}", ex.getMessage());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
    }

    // -------------------------------------------------------------------------
    // Erreur interne inattendue
    // HTTP 500 Internal Server Error
    // -------------------------------------------------------------------------
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGenericException(Exception ex) {

        ErrorResponse response = ErrorResponse.builder()
                .timestamp(LocalDateTime.now())
                .status(HttpStatus.INTERNAL_SERVER_ERROR.value())
                .error("Erreur interne")
                .message("Une erreur inattendue s'est produite")
                .build();

        log.error("Erreur interne non gérée", ex);
        return ResponseEntity.internalServerError().body(response);
    }
}

