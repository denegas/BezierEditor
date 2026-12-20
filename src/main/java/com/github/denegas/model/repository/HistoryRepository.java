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

    public List<History> findAll(int limit, int offset) {
        String hql = """
                FROM History h
                ORDER BY h.createdAt DESC
                """;
        return entityManager.createQuery(hql, History.class)
                .setFirstResult(offset)
                .setMaxResults(limit)
                .getResultList();
    }

    public History save(History history, long userId) {
        User user = entityManager.find(User.class, userId);
        user.addHistory(history);

        entityManager.persist(history);

        return history;
    }

    public Optional<History> findById(Long id) {
        History history = entityManager.find(History.class, id);

        return Optional.ofNullable(history);
    }

    public void delete(Long id) {
        History historyProxy = entityManager.getReference(History.class, id);
        entityManager.remove(historyProxy);
    }

    public List<History> findAllByUserId(Long userId, int limit, int offset) {
        String hql = """
                FROM History h
                WHERE h.user.id = :userId
                ORDER BY h.createdAt DESC
                """;
        return entityManager.createQuery(hql, History.class)
                .setParameter("userId", userId)
                .setFirstResult(offset)
                .setMaxResults(limit)
                .getResultList();
    }

    public Optional<History> findByUserIdAndTitle(Long userId, String title) {
        String hql = """
                FROM History h
                WHERE h.title = :title
                AND h.user.id = :userId
                """;

        return entityManager.createQuery(hql, History.class)
                .setParameter("title", title)
                .setParameter("userId", userId)
                .getResultStream()
                .findFirst();
    }

    public List<History> findAllByTitle(String title, int limit, int offset) {
        String hql = """
                FROM History h
                WHERE h.title = :title
                ORDER BY h.createdAt DESC
                """;

        return entityManager.createQuery(hql, History.class)
                .setParameter("title", title)
                .setFirstResult(offset)
                .setMaxResults(limit)
                .getResultList();
    }

    public Long count() {
        String hql = """
                SELECT COUNT(h)
                FROM History h
                """;

        return entityManager.createQuery(hql, Long.class)
                .getSingleResult();
    }

    public Long countByTitle(String title) {
        String hql = """
                SELECT COUNT(h)
                FROM History h
                WHERE h.title =: title
                """;

        return entityManager.createQuery(hql, Long.class)
                .setParameter("title", title)
                .getSingleResult();
    }

    public Long countPerUser(long userId) {
        String hql = """
                SELECT COUNT(h)
                FROM History h
                WHERE h.user.id =: userId
                """;

        return entityManager.createQuery(hql, Long.class)
                .setParameter("userId", userId)
                .getSingleResult();
    }
}
