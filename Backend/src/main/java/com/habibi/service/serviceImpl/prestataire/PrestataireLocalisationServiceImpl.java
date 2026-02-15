package com.habibi.service.serviceImpl.prestataire;

import com.habibi.dto.prestataire.PrestataireLocalisationDto;
import com.habibi.exception.NotFoundException;
import com.habibi.mapper.PrestataireLocalisationMapper;
import com.habibi.model.PrestataireProfile;
import com.habibi.model.prestataire.InformationEntreprise;
import com.habibi.model.prestataire.PrestataireLocalisation;
import com.habibi.repository.PrestataireLocalisationRepository;
import com.habibi.service.PrestataireLocalisationService;
import com.habibi.service.serviceImpl.UserContextService;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PrestataireLocalisationServiceImpl implements PrestataireLocalisationService {

    private final PrestataireLocalisationRepository prestataireLocalisationRepository ;
    private final PrestataireLocalisationMapper prestataireLocalisationMapper ;
    private final UserContextService userContextService;

    @Override
    public PrestataireLocalisationDto create(PrestataireLocalisationDto dto) {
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
        PrestataireLocalisation entity = prestataireLocalisationMapper.toENTITY(dto);

        // 3️⃣ Lier l'entity au profil prestataire
        entity.setPrestataireProfile(prestataireProfile);
        // 4️⃣ Sauvegarder
        PrestataireLocalisation saved = prestataireLocalisationRepository.save(entity);
        // 5️⃣ Retourner le DTO
        return prestataireLocalisationMapper.toDTO(saved);
      }
    @Override
    public PrestataireLocalisationDto getByCurrentPrestataire() {
        // Récupère le profil du prestataire connecté
        PrestataireProfile prestataireProfile = userContextService.getCurrentPrestataireProfile();
        // Cherche l'information entreprise liée
        PrestataireLocalisation info = prestataireLocalisationRepository
                .findByPrestataireProfile(prestataireProfile)
                .orElseThrow(() -> new EntityNotFoundException(
                        "InformationEntreprise introuvable pour ce prestataire"));

        // Convertit en DTO
        return prestataireLocalisationMapper.toDTO(info);
    }


    @Override
    public PrestataireLocalisationDto update(Integer integer, PrestataireLocalisationDto dto) throws NotFoundException {
        return null;
    }

    @Override
    public PrestataireLocalisationDto findById(Integer integer) throws NotFoundException {
        return null;
    }

    @Override
    public List<PrestataireLocalisationDto> findAll() {
        return null;
    }

    @Override
    public Page<PrestataireLocalisationDto> findPage(int pageSize, int pageNumber) {
        return null;
    }

    @Override
    public void delete(Integer integer) throws NotFoundException {

    }


}
