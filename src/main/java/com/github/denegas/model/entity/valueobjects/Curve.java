package com.github.denegas.model.entity.valueobjects;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;

public record Curve(
        @NotNull(message = "startPoint is required")
        @Valid
        Point startPoint,

        @NotNull(message = "endPoint is required")
        @Valid
        Point endPoint,

        @NotNull(message = "startControlPoint is required")
        @Valid
        Point startControlPoint,

        @NotNull(message = "endControlPoint is required")
        @Valid
        Point endControlPoint) {
}
