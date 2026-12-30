package com.github.denegas.model.dto;

import com.github.denegas.model.entity.valueobjects.Graph;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record HistoryRequestDto(

        @NotNull(message = "graph is required")
        @Valid
        Graph graph,

        @NotBlank(message = "title is required")
        String title) {
        public HistoryRequestDto {
                title = title.trim().toLowerCase();
        }
}
