package com.github.denegas.model.dto.auth;

import jakarta.validation.constraints.NotBlank;

public record LoginRequestDto(@NotBlank(message = "username is required")
                              String username,

                              @NotBlank(message = "password is required")
                              String password) {
}
