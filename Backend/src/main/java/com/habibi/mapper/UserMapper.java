package com.habibi.mapper;


import com.habibi.dto.ClientProfileDto;
import com.habibi.dto.PrestataireProfileDto;
import com.habibi.dto.UserDto;
import com.habibi.model.ClientProfile;
import com.habibi.model.PrestataireProfile;
import com.habibi.model.User;
import org.mapstruct.*;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface UserMapper extends BaseMapper<UserDto, User> {

    // Mapping global vers UserDto
    @Mapping(source = "prestataireProfile", target = "prestataireProfile")
    @Mapping(source = "clientProfile", target = "clientProfile")
    UserDto toUserDto(User user);

    // Mapping profil Prestataire
    @Mapping(source = "email", target = "email")
    @Mapping(source = "businessName", target = "businessName")
    @Mapping(source = "category", target = "category")
    PrestataireProfileDto toPrestataireProfileDto(PrestataireProfile profile);

    // Mapping profil Client
    @Mapping(source = "weddingYear", target = "weddingYear")
    @Mapping(source = "weddingMonth", target = "weddingMonth")
    @Mapping(source = "clientRole", target = "clientRole")
    ClientProfileDto toClientProfileDto(ClientProfile profile);
}