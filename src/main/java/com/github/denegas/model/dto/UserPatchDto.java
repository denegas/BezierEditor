package com.github.denegas.model.dto;

public record UserPatchDto(String name, String oldPassword, String newPassword) {
}
