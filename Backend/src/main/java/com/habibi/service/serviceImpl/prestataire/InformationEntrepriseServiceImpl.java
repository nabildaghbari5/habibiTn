package com.habibi.service.serviceImpl.prestataire;
import com.habibi.dto.prestataire.InformationEntrepriseDto;
import com.habibi.exception.NotFoundException;
import com.habibi.mapper.InformationEntrepriseMapper;
import com.habibi.model.PrestataireProfile;
import com.habibi.model.prestataire.InformationEntreprise;
import com.habibi.repository.InformationEntrepriseRepository;
import com.habibi.service.InformationEntrepriseService;
import com.habibi.service.serviceImpl.UserContextService;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class InformationEntrepriseServiceImpl  implements InformationEntrepriseService {
    private final InformationEntrepriseRepository informationEntrepriseRepository;
    private final InformationEntrepriseMapper informationEntrepriseMapper ;
    private final UserContextService userContextService;

    @Override
    @Transactional
    public InformationEntrepriseDto create(InformationEntrepriseDto dto) {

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
        InformationEntreprise entity = informationEntrepriseMapper.toENTITY(dto);

        // 3️⃣ Lier l'entity au profil prestataire
        entity.setPrestataireProfile(prestataireProfile);

        // 4️⃣ Sauvegarder
        InformationEntreprise saved = informationEntrepriseRepository.save(entity);

        // 5️⃣ Retourner le DTO
        return informationEntrepriseMapper.toDTO(saved);
    }

    @Override
    public InformationEntrepriseDto getByCurrentPrestataire() {
        // Récupère le profil du prestataire connecté
        PrestataireProfile prestataireProfile = userContextService.getCurrentPrestataireProfile();
        // Cherche l'information entreprise liée
        InformationEntreprise info = informationEntrepriseRepository
                .findByPrestataireProfile(prestataireProfile)
                .orElseThrow(() -> new EntityNotFoundException(
                        "InformationEntreprise introuvable pour ce prestataire"));

        // Convertit en DTO
        return informationEntrepriseMapper.toDTO(info);
    }

    @Override
    public InformationEntrepriseDto findByPrestataireId(Integer id) {
        PrestataireProfile prestataireProfile = userContextService.getCurrentPrestataireProfile();
        InformationEntreprise info = informationEntrepriseRepository
                .findByPrestataireProfile_Id(prestataireProfile.getId());
        return informationEntrepriseMapper.toDTO(info);
    }

    @Override
    @Transactional
    public InformationEntrepriseDto update(Integer id, InformationEntrepriseDto dto) throws NotFoundException {

        InformationEntreprise existing = informationEntrepriseRepository.findById(id)
                .orElseThrow(() ->
                        new NotFoundException("InformationEntreprise not found with id: " + id)
                );

        // update partiel propre via mapper
        informationEntrepriseMapper.partialUpdate(existing ,dto);

        InformationEntreprise updated = informationEntrepriseRepository.save(existing);

        return informationEntrepriseMapper.toDTO(updated);
    }

    @Override
    public InformationEntrepriseDto findById(Integer id) throws NotFoundException {

        InformationEntreprise entity = informationEntrepriseRepository.findById(id)
                .orElseThrow(() ->
                        new NotFoundException("InformationEntreprise not found with id: " + id)
                );

        return informationEntrepriseMapper.toDTO(entity);
    }

    @Override
    public List<InformationEntrepriseDto> findAll() {
        return null;
    }

    @Override
    public Page<InformationEntrepriseDto> findPage(int pageSize, int pageNumber) {
        return null;
    }

    @Override
    public void delete(Integer integer) throws NotFoundException {

    }


}
