package com.github.denegas.model.dto;

import com.github.denegas.model.entity.valueobjects.Graph;

public record HistoryResponseDto(Long id, Graph graph, Long userId, String title, String createdAt) {
}
