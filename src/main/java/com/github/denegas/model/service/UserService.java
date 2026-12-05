package com.github.denegas.model.service;

import com.github.denegas.model.dto.UserRequestDto;
import com.github.denegas.model.dto.UserResponseDto;
import com.github.denegas.model.entity.User;
import com.github.denegas.model.exception.AlreadyExistsException;
import com.github.denegas.model.exception.NotFoundException;
import com.github.denegas.model.mapper.UserMapper;
import com.github.denegas.model.repository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import org.hibernate.exception.ConstraintViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, UserMapper userMapper, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.userMapper = userMapper;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public List<UserResponseDto> findAll() {
        List<User> users = userRepository.findAll();
        return userMapper.toDtoList(users);
    }

    @Transactional
    public UserResponseDto create(UserRequestDto userRequestDto) {
        String encodedPassword = passwordEncoder.encode(userRequestDto.password());
        User userToBeCreated = userMapper.toEntity(userRequestDto, encodedPassword);
        User createdUser;
        try {
            createdUser = userRepository.save(userToBeCreated);
        } catch (ConstraintViolationException e) {
            throw new AlreadyExistsException("creating user already exists");
        }
        return userMapper.toDto(createdUser);
    }

    @Transactional
    public UserResponseDto findById(Long id) {
        User user = userRepository.find(id).orElseThrow(() -> new NotFoundException("user not found"));

        return userMapper.toDto(user);
    }

    @Transactional
    public UserResponseDto findByName(String name) {
        User user = userRepository.findByName(name).orElseThrow(() -> new NotFoundException("user not found"));

        return userMapper.toDto(user);
    }

    @Transactional
    public void deleteById(Long id) {
        try {
            userRepository.delete(id);
        } catch (EntityNotFoundException e) {
            throw new NotFoundException("not found deleting user");
        }
    }
}
