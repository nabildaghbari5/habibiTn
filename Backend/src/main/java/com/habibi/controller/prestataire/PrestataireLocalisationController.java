package com.habibi.controller.prestataire;

import com.habibi.dto.prestataire.InformationEntrepriseDto;
import com.habibi.dto.prestataire.PrestataireLocalisationDto;
import com.habibi.service.PrestataireLocalisationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/localisation")
@RequiredArgsConstructor
public class PrestataireLocalisationController {

    private final PrestataireLocalisationService prestataireLocalisationService ;

    @PostMapping
    public ResponseEntity<PrestataireLocalisationDto> create(
            @Valid @RequestBody PrestataireLocalisationDto dto) {

        PrestataireLocalisationDto created = prestataireLocalisationService.create(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/me")
    public ResponseEntity<PrestataireLocalisationDto> getCurrentPrestataireLoc(){
        PrestataireLocalisationDto dto = prestataireLocalisationService.getByCurrentPrestataire();
        return ResponseEntity.ok(dto);
    }


}
