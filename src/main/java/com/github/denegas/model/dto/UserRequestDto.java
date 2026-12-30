package com.github.denegas.model.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record UserRequestDto(
        @NotBlank(message = "name is required")
        @Pattern(regexp = "^[a-zA-Z0-9_-]{3,20}$", message = "username length must be between 3 and 20 letters, without special characters")
        String name,

        @NotBlank(message = "email is required")
        @Email(message = "invalid email format")
        String email,

        @NotBlank(message = "password is required")
        // password must contain at least 1 uppercase letter, one digit, and must have length between 8 and 64
        @Pattern(regexp = "^(?=.*[A-Z])(?=.*[0-9])(?=.*[!?@#$%&*\\-_.])[a-zA-Z0-9!?@#$%&*\\-_.]{8,64}$", message = "password must contain at least 1 uppercase letter, one digit, and must have length between 8 and 64 ")
        String password
) {
        public UserRequestDto {
                name = name.trim().toLowerCase();
                email = email.trim().toLowerCase();
                password = password.trim();
        }
}
