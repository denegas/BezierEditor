package com.github.denegas.model.dto;

import java.util.List;

public record PageResponseDto<T>(List<T> content, int limit, int offset, long totalElements) {
}
