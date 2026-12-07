package com.github.denegas.model.repository;

import com.github.denegas.model.dto.HistoryResponseDto;
import com.github.denegas.model.entity.History;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public class HistoryRepository {
    public List<HistoryResponseDto> findAll() {
        return null;
    }

    public History save(History history) {
        return null;
    }

    public Optional<History> findById(Long id) {
        return Optional.empty();
    }

    public void delete(Long id) {
        
    }
}
