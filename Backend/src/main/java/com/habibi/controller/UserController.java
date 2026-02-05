package com.habibi.controller;

import com.habibi.dto.UserDto;
import com.habibi.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService ;


    @GetMapping("/me")
    public ResponseEntity<UserDto> me(){
      return ResponseEntity.ok(userService.getCurrentUser());
    }

}
