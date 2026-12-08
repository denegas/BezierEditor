package com.github.denegas.model.repository;

import com.github.denegas.model.entity.History;
import com.github.denegas.model.entity.User;
import jakarta.persistence.EntityManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public class HistoryRepository {
    private final EntityManager entityManager;

    @Autowired
    public HistoryRepository(EntityManager entityManager) {
        this.entityManager = entityManager;
    }

    public List<History> findAll() {
        return null;
    }

    public History save(History history, long userId) {
        return null;
    }

    public Optional<History> findById(Long id) {
        return Optional.empty();
    }

    public void delete(Long id) {

    }

    public List<History> findAllByUserId(Long userId) {
        return null;
    }

    public Optional<History> findByUserIdAndTitle(Long userId, String title) {
        return Optional.empty();
    }
}
