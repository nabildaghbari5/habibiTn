package com.habibi.service;

import com.habibi.dto.UserDto;


public interface UserService extends BaseService<UserDto, Integer>{
    UserDto getCurrentUser();
}
