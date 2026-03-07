package com.habibi.controller.prestataire;

import com.habibi.dto.prestataire.InformationEntrepriseDto;
import com.habibi.dto.prestataire.ReseauxSociauxDto;
import com.habibi.service.ReseauxSociauxService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reseaux")
@RequiredArgsConstructor
public class ReseauxSociauxController {
    public final ReseauxSociauxService reseauxSociauxService ;

    @PostMapping
    public ResponseEntity<ReseauxSociauxDto> create(
            @Valid @RequestBody ReseauxSociauxDto dto) {

        ReseauxSociauxDto created = reseauxSociauxService.create(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/me")
    public ResponseEntity<ReseauxSociauxDto> getCurrentPrestataireInfo(){
        ReseauxSociauxDto dto = reseauxSociauxService.getByCurrentPrestataire();
        return ResponseEntity.ok(dto);
    }

    @GetMapping("/prestataire/{id}")
    public ResponseEntity<ReseauxSociauxDto> findByPrestataireId(@PathVariable Integer id) {

        ReseauxSociauxDto response = reseauxSociauxService.findByPrestataireId(id);

        return ResponseEntity.ok(response);
    }
}
