package com.habibi.service;

import com.habibi.dto.prestataire.ReseauxSociauxDto;

public interface ReseauxSociauxService extends BaseService<ReseauxSociauxDto , Integer> {
    ReseauxSociauxDto getByCurrentPrestataire();

    ReseauxSociauxDto findByPrestataireId(Integer id);
}
