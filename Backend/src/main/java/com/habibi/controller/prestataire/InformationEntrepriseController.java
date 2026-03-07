package com.habibi.controller.prestataire;

import com.habibi.dto.prestataire.InformationEntrepriseDto;
import com.habibi.dto.prestataire.PhotosVideosResponse;
import com.habibi.exception.NotFoundException;
import com.habibi.model.prestataire.InformationEntreprise;
import com.habibi.service.InformationEntrepriseService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/information_entreprise")
@RequiredArgsConstructor
public class InformationEntrepriseController {

    private final InformationEntrepriseService informationEntrepriseService;
    @PostMapping
    public ResponseEntity<InformationEntrepriseDto> create(
            @Valid @RequestBody InformationEntrepriseDto dto) {

        InformationEntrepriseDto created = informationEntrepriseService.create(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/me")
    public ResponseEntity<InformationEntrepriseDto> getCurrentPrestataireInfo(){
        InformationEntrepriseDto dto = informationEntrepriseService.getByCurrentPrestataire();
        return ResponseEntity.ok(dto);
    }

    @PutMapping("/{id}")
    public ResponseEntity<InformationEntrepriseDto> update(
            @PathVariable Integer id,
            @Valid @RequestBody InformationEntrepriseDto dto) throws NotFoundException {

        InformationEntrepriseDto updated = informationEntrepriseService.update(id, dto);
        return ResponseEntity.ok(updated);
    }
    @GetMapping("/{id}")
    public ResponseEntity<InformationEntrepriseDto> findById(@PathVariable Integer id) throws NotFoundException {
        InformationEntrepriseDto dto = informationEntrepriseService.findById(id);
        return ResponseEntity.ok(dto);
    }

    @GetMapping("/prestataire/{id}")
    public ResponseEntity<InformationEntrepriseDto> findByPrestataireId(@PathVariable Integer id) {

       InformationEntrepriseDto response = informationEntrepriseService.findByPrestataireId(id);

        return ResponseEntity.ok(response);
    }


}

