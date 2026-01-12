package com.habibi.mapper;


import com.habibi.dto.ClientProfileDto;
import com.habibi.dto.PrestataireProfileDto;
import com.habibi.dto.UserDto;
import com.habibi.model.User;
import org.mapstruct.*;

@Mapper(componentModel = "spring")
public interface UserMapper extends BaseMapper<UserDto, User> {

    //Mapper Prestataire
    @Mapping(source = "id", target = "userId")
    @Mapping(source = "fullName", target = "fullName")
    @Mapping(source = "phoneNumber", target = "phoneNumber")
    @Mapping(source = "prestataireProfile.email", target = "email")
    @Mapping(source = "prestataireProfile.businessName", target = "businessName")
    @Mapping(source = "prestataireProfile.category", target = "category")
    PrestataireProfileDto toPrestataireProfileDto(User user);


    //Mapper Client
    @Mapping(source = "id", target = "userId")
    @Mapping(source = "fullName", target = "fullName")
    @Mapping(source = "phoneNumber", target = "phoneNumber")
    @Mapping(source = "clientProfile.weddingYear", target = "weddingYear")
    @Mapping(source = "clientProfile.weddingMonth", target = "weddingMonth")
    @Mapping(source = "clientProfile.clientRole", target = "clientRole")
    ClientProfileDto toClientProfileDto(User user);
}
