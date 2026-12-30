package com.github.denegas.model.repository;

import com.github.denegas.model.entity.User;
import jakarta.persistence.EntityManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public class UserRepository {
    private final EntityManager entityManager;

    @Autowired
    public UserRepository(EntityManager entityManager) {
        this.entityManager = entityManager;
    }

    public List<User> findAll(int limit, int offset) {
        String hql = """
                FROM User u
                ORDER BY u.id DESC
                """;
        return entityManager.createQuery(hql, User.class)
                .setFirstResult(offset)
                .setMaxResults(limit)
                .getResultList();
    }

    public User save(User userToBeCreated) {
        entityManager.persist(userToBeCreated);

        return userToBeCreated;
    }

    public Optional<User> findById(Long id) {
        User user = entityManager.find(User.class, id);

        return Optional.ofNullable(user);
    }

    public void delete(Long id) {
        User userProxy = entityManager.getReference(User.class, id);
        entityManager.remove(userProxy);
    }

    public Optional<User> findByName(String name) {
        String hql = """
                FROM User user
                WHERE user.name = :name
                """;
        User user = entityManager.createQuery(hql, User.class)
                .setParameter("name", name)
                .getSingleResultOrNull();

        return Optional.ofNullable(user);
    }
    public Optional<User> findByNameExceptById(String name, long exceptedOneId) {
        String hql = """
                FROM User user
                WHERE user.name = :name
                AND user.id <> :exceptedId
                """;
        User user = entityManager.createQuery(hql, User.class)
                .setParameter("name", name)
                .setParameter("exceptedId", exceptedOneId)
                .getSingleResultOrNull();

        return Optional.ofNullable(user);
    }

    public boolean isExistsById(long id) {
        String hql = """
                SELECT 1 FROM User
                WHERE id = :userId
                """;
        return !entityManager.createQuery(hql, Integer.class)
                .setParameter("userId", id)
                .getResultList()
                .isEmpty();
    }

    public Optional<String> findPasswordHashByUserId(long userId) {
        String hql = """
                SELECT u.password.hashedValue
                FROM User u
                WHERE u.id = :userId
                """;
        String hash = entityManager.createQuery(hql,String.class)
                .setParameter("userId" ,userId)
                .getSingleResultOrNull();

        return Optional.ofNullable(hash);
    }
}
