package com.github.denegas.model.dto;

public record UserPatchDto(String name, String oldPassword, String newPassword) {
    public UserPatchDto {
        name = name.trim().toLowerCase();
        oldPassword = oldPassword.trim();
        newPassword = newPassword.trim();
    }
}
