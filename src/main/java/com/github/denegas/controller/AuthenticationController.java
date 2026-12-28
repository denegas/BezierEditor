package com.github.denegas.controller;

import com.github.denegas.model.dto.LoginRequestDto;
import com.github.denegas.model.dto.LoginResponseDto;
import com.github.denegas.model.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class AuthenticationController {
    private final UserService userService;

    @Autowired
    public AuthenticationController(UserService userService) {
        this.userService = userService;
    }

//    @PostMapping("/login")
//    public LoginResponseDto login(@RequestBody @Valid LoginRequestDto loginRequestDto) {
//        return userService.login(loginRequestDto);
//    }
}
