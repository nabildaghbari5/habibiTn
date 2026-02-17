package com.habibi.service.serviceImpl.prestataire;

import com.habibi.dto.prestataire.PromotionsDto;
import com.habibi.exception.NotFoundException;
import com.habibi.mapper.PromotionsMapper;
import com.habibi.model.PrestataireProfile;
import com.habibi.model.prestataire.InformationEntreprise;
import com.habibi.model.prestataire.Promotions;
import com.habibi.repository.PromotionsRepository;
import com.habibi.service.PromotionsService;
import com.habibi.service.serviceImpl.UserContextService;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PromotionsServiceImpl implements PromotionsService {

    public final PromotionsMapper promotionsMapper ;
    public final PromotionsRepository promotionsRepository ;
    private final UserContextService userContextService;


    @Override
    public PromotionsDto create(PromotionsDto dto){

        if (dto == null) {
            throw new IllegalArgumentException("InformationEntrepriseDto must not be null");
        }

        // 1️⃣ Récupérer le profil prestataire de l'utilisateur connecté
        PrestataireProfile prestataireProfile = userContextService.getCurrentPrestataireProfile();
        if (prestataireProfile == null) {
            throw new IllegalStateException("PrestataireProfile introuvable pour l'utilisateur connecté");
        }

        //pour assurer une seulle entity par prestataire


        // 2️⃣ Mapper le DTO en entity
        Promotions entity = promotionsMapper.toENTITY(dto);

        // 3️⃣ Lier l'entity au profil prestataire
        entity.setPrestataireProfile(prestataireProfile);

        // 4️⃣ Sauvegarder
        Promotions saved = promotionsRepository.save(entity);

        // 5️⃣ Retourner le DTO
        return promotionsMapper.toDTO(saved);
    }

    @Override
    public PromotionsDto getByCurrentPrestataire() {
        // Récupère le profil du prestataire connecté
        PrestataireProfile prestataireProfile = userContextService.getCurrentPrestataireProfile();
        // Cherche l'information entreprise liée
        Promotions info = promotionsRepository
                .findByPrestataireProfile(prestataireProfile)
                .orElseThrow(() -> new EntityNotFoundException(
                        "InformationEntreprise introuvable pour ce prestataire"));

        // Convertit en DTO
        return promotionsMapper.toDTO(info);
    }



    @Override
    public PromotionsDto update(Integer integer, PromotionsDto dto) throws NotFoundException {
        return null;
    }

    @Override
    public PromotionsDto findById(Integer integer) throws NotFoundException {
        return null;
    }

    @Override
    public List<PromotionsDto> findAll() {
        return null;
    }

    @Override
    public Page<PromotionsDto> findPage(int pageSize, int pageNumber) {
        return null;
    }

    @Override
    public void delete(Integer integer) throws NotFoundException {

    }


}
