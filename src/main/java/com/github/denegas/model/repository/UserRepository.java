package com.github.denegas.model.repository;


import com.github.denegas.model.entity.User;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public class UserRepository {
    public List<User> findAll() {
        return null;
    }

    public User save(User userToBeCreated) {
        return null;
    }

    public Optional<User> find(Long id) {
        return Optional.empty();
    }

    public void delete(Long id) {

    }
}
