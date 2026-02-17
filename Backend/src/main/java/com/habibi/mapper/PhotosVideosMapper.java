package com.habibi.mapper;

import com.habibi.dto.prestataire.PhotosVideosDto;
import com.habibi.model.prestataire.PhotosVideos;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface PhotosVideosMapper extends BaseMapper<PhotosVideosDto , PhotosVideos>{

}
