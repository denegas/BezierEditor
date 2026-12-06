package com.github.denegas.model.entity.valueobjects;

import jakarta.validation.Valid;

import java.util.List;

public record Graph(
        List<@Valid Curve> curves) {
}
