package com.habibi.mapper;

import com.habibi.dto.prestataire.ReseauxSociauxDto;
import com.habibi.model.prestataire.ReseauxSociaux;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)

public interface ReseauxSociauxMapper extends  BaseMapper<ReseauxSociauxDto , ReseauxSociaux> {
}
