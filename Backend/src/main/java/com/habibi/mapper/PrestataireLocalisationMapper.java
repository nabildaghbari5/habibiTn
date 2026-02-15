package com.habibi.mapper;

import com.habibi.dto.prestataire.PrestataireLocalisationDto;
import com.habibi.model.prestataire.PrestataireLocalisation;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)

public interface PrestataireLocalisationMapper extends  BaseMapper<PrestataireLocalisationDto , PrestataireLocalisation>{
}
