package com.habibi.service;

import com.habibi.dto.prestataire.PromotionsDto;

public interface PromotionsService extends BaseService<PromotionsDto ,Integer>{
    PromotionsDto getByCurrentPrestataire();
}
