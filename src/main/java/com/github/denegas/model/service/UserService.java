package com.github.denegas.model.service;

import com.github.denegas.model.dto.*;
import com.github.denegas.model.entity.User;
import com.github.denegas.model.exception.AlreadyExistsException;
import com.github.denegas.model.exception.InvalidCredentialsException;
import com.github.denegas.model.exception.NotFoundException;
import com.github.denegas.model.exception.ValidationException;
import com.github.denegas.model.mapper.UserMapper;
import com.github.denegas.model.repository.UserRepository;
import com.github.denegas.model.validator.UserValidator;
import jakarta.persistence.EntityNotFoundException;
import org.hibernate.exception.ConstraintViolationException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
//TODO : CONTINUE ALL ENDPOINTS REBUILDING FROM FIGMA STRUCTURE
public class UserService {
    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;
    private final UserValidator userValidator;

    @Autowired
    public UserService(UserRepository userRepository, UserMapper userMapper, PasswordEncoder passwordEncoder, UserValidator userValidator) {
        this.userRepository = userRepository;
        this.userMapper = userMapper;
        this.passwordEncoder = passwordEncoder;
        this.userValidator = userValidator;
    }

    @Transactional
    public List<UserResponseDto> findAll(Integer limit, Integer offset) {
        List<User> users = userRepository.findAll(limit, offset);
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
        User user = userRepository.findById(id).orElseThrow(() -> new NotFoundException("user not found"));

        return userMapper.toDto(user);
    }

    @Transactional
    public UserResponseDto findByName(String name) {
        User user = userRepository.findByName(name).orElseThrow(() -> new NotFoundException("user not found"));

        return userMapper.toDto(user);
    }
    @PreAuthorize("#id == principal.id")
    @Transactional
    public void deleteById(Long id) {
        try {
            userRepository.delete(id);
        } catch (EntityNotFoundException e) {
            throw new NotFoundException("not found deleting user");
        }
    }

    @PreAuthorize("#id == principal.id")
    @Transactional
    public void updateById(UserPatchDto userPatchDto, Long id) {
        User userToBeUpdated = userRepository.findById(id).orElseThrow(() -> new NotFoundException("user not found"));
        String encodedPassword = userToBeUpdated.getPassword().getHashedValue();
        if (!passwordEncoder.matches(userPatchDto.oldPassword(), encodedPassword)) {
            throw new InvalidCredentialsException("old password doesn't match to the actual one");
        }
        String updatedName = userPatchDto.name();
        if (!userValidator.isValidUsername(updatedName)) {
            throw new ValidationException("invalid username");
        }
        if (userRepository.findByNameExceptById(updatedName, id).isPresent()) {
            throw new AlreadyExistsException("user with that name already exists");
        }

        String rawUpdatedPassword = userPatchDto.newPassword();
        if (!userValidator.isValidPassword(rawUpdatedPassword)) {
            throw new ValidationException("invalid password");
        }
        String encodedUpdatedPassword = passwordEncoder.encode(rawUpdatedPassword);
        userToBeUpdated.setName(updatedName);
        userToBeUpdated.updatePassword(encodedUpdatedPassword);
    }

    @Transactional
    public boolean existsById(Long id) {
        return userRepository.isExistsById(id);
    }

}
