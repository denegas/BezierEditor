package com.github.denegas.model.dto.auth;

import com.github.denegas.model.dto.UserResponseDto;

public record LoginResponseDto(UserResponseDto userResponseDto, String message) {
}
