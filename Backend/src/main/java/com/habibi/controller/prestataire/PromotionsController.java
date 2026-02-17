package com.habibi.controller.prestataire;

import com.habibi.dto.prestataire.InformationEntrepriseDto;
import com.habibi.dto.prestataire.PromotionsDto;
import com.habibi.service.PromotionsService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("api/promotions")
@RequiredArgsConstructor
public class PromotionsController {

    public final PromotionsService promotionsService ;

    @PostMapping
    public ResponseEntity<PromotionsDto> create(
            @Valid @RequestBody PromotionsDto dto) {

        PromotionsDto created = promotionsService.create(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/me")
    public ResponseEntity<PromotionsDto> getCurrentPrestatairePromotions(){
        PromotionsDto dto = promotionsService.getByCurrentPrestataire();
        return ResponseEntity.ok(dto);
    }
}
