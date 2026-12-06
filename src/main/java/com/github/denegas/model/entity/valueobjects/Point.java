package com.github.denegas.model.entity.valueobjects;

import jakarta.validation.constraints.NotNull;

public record Point(
        @NotNull(message = "x Point value is required")
        double x,

        @NotNull(message = "y Point value is required")
        double y) {
}
