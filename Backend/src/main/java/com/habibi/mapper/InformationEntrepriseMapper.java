package com.habibi.mapper;

import com.habibi.dto.prestataire.InformationEntrepriseDto;
import com.habibi.model.prestataire.InformationEntreprise;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface InformationEntrepriseMapper extends BaseMapper<InformationEntrepriseDto , InformationEntreprise> {


}
