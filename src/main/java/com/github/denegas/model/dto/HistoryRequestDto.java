package com.github.denegas.model.dto;

import com.github.denegas.model.entity.valueobjects.Graph;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record HistoryRequestDto(
        @NotNull(message = "user id is required")
        @Positive(message = "user id must be positive")
        Long userId,

        @NotNull(message = "graph is required")
        @Valid
        Graph graph,

        @NotBlank(message = "title is required")
        String title) {
}
