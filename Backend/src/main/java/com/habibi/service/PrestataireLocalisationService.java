package com.habibi.service;

import com.habibi.dto.prestataire.PrestataireLocalisationDto;

public interface PrestataireLocalisationService extends  BaseService<PrestataireLocalisationDto , Integer> {
    PrestataireLocalisationDto getByCurrentPrestataire();
}
