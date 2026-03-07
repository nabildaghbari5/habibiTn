package com.habibi.service;

import com.habibi.dto.prestataire.InformationEntrepriseDto;
import com.habibi.model.prestataire.InformationEntreprise;

public interface InformationEntrepriseService extends BaseService<InformationEntrepriseDto, Integer >{
    InformationEntrepriseDto getByCurrentPrestataire();

    InformationEntrepriseDto findByPrestataireId(Integer id);
}
