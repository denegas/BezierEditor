package com.github.denegas.model.mapper;

import com.github.denegas.model.dto.HistoryRequestDto;
import com.github.denegas.model.dto.HistoryResponseDto;
import com.github.denegas.model.entity.History;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface HistoryMapper {
    @Mapping(target = "userId", source = "history.user.id")
    HistoryResponseDto toDto(History history);

    List<HistoryResponseDto> toDtoList(List<History> histories);

    @Mapping(target = "id", ignore = true)
    History toEntity(HistoryRequestDto historyRequestDto);
}
