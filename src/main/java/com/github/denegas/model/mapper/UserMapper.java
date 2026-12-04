package com.github.denegas.model.mapper;

import com.github.denegas.model.dto.UserRequestDto;
import com.github.denegas.model.dto.UserResponseDto;
import com.github.denegas.model.entity.User;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface UserMapper {
    UserResponseDto toDto(User user);

    List<UserResponseDto> toDtoList(List<User> users);

    User toEntity(UserRequestDto requestDto);
}
