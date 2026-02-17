package com.habibi.mapper;

import com.habibi.dto.prestataire.PromotionsDto;
import com.habibi.model.prestataire.Promotions;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface PromotionsMapper extends BaseMapper<PromotionsDto , Promotions>{
}
