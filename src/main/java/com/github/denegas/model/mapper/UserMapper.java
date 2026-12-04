package com.github.denegas.model.mapper;

import com.github.denegas.model.dto.UserRequestDto;
import com.github.denegas.model.dto.UserResponseDto;
import com.github.denegas.model.entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface UserMapper {
    UserResponseDto toDto(User user);

    List<UserResponseDto> toDtoList(List<User> users);

    @Mapping(target = "password.hashedValue", source = "encodedPassword")
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "password.user", ignore = true)
    User toEntity(UserRequestDto requestDto, String encodedPassword);
}
