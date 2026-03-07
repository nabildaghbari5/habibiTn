package com.habibi.service.serviceImpl.prestataire;

import com.habibi.dto.prestataire.InformationEntrepriseDto;
import com.habibi.dto.prestataire.ReseauxSociauxDto;
import com.habibi.exception.NotFoundException;
import com.habibi.mapper.ReseauxSociauxMapper;
import com.habibi.model.PrestataireProfile;
import com.habibi.model.prestataire.InformationEntreprise;
import com.habibi.model.prestataire.ReseauxSociaux;
import com.habibi.repository.ReseauxSociauxRepository;
import com.habibi.service.ReseauxSociauxService;
import com.habibi.service.serviceImpl.UserContextService;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ReseauxSociauxServiceImpl implements ReseauxSociauxService {

    public final ReseauxSociauxMapper reseauxSociauxMapper ;
    public final ReseauxSociauxRepository reseauxSociauxRepository ;
    private final UserContextService userContextService;

    @Override
    @Transactional
    public ReseauxSociauxDto create(ReseauxSociauxDto dto) {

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
        ReseauxSociaux entity = reseauxSociauxMapper.toENTITY(dto);

        // 3️⃣ Lier l'entity au profil prestataire
        entity.setPrestataireProfile(prestataireProfile);

        // 4️⃣ Sauvegarder
        ReseauxSociaux saved = reseauxSociauxRepository.save(entity);

        // 5️⃣ Retourner le DTO
        return reseauxSociauxMapper.toDTO(saved);
    }

    @Override
    public ReseauxSociauxDto getByCurrentPrestataire() {
        // Récupère le profil du prestataire connecté
        PrestataireProfile prestataireProfile = userContextService.getCurrentPrestataireProfile();
        // Cherche l'information entreprise liée
        ReseauxSociaux info = reseauxSociauxRepository
                .findByPrestataireProfile(prestataireProfile)
                .orElseThrow(() -> new EntityNotFoundException(
                        "InformationEntreprise introuvable pour ce prestataire"));

        // Convertit en DTO
        return reseauxSociauxMapper.toDTO(info);
    }

    @Override
    public ReseauxSociauxDto findByPrestataireId(Integer id) {
        PrestataireProfile prestataireProfile = userContextService.getCurrentPrestataireProfile();
        ReseauxSociaux reseauxSociaux = reseauxSociauxRepository
                .findByPrestataireProfile_Id(prestataireProfile.getId());
        return reseauxSociauxMapper.toDTO(reseauxSociaux);
    }



    @Override
    public ReseauxSociauxDto update(Integer integer, ReseauxSociauxDto dto) throws NotFoundException {
        return null;
    }

    @Override
    public ReseauxSociauxDto findById(Integer integer) throws NotFoundException {
        return null;
    }

    @Override
    public List<ReseauxSociauxDto> findAll() {
        return null;
    }

    @Override
    public Page<ReseauxSociauxDto> findPage(int pageSize, int pageNumber) {
        return null;
    }

    @Override
    public void delete(Integer integer) throws NotFoundException {

    }
}
