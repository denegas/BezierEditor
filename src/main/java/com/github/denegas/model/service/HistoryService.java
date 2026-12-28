package com.github.denegas.model.service;

import com.github.denegas.model.dto.HistoryRequestDto;
import com.github.denegas.model.dto.HistoryResponseDto;
import com.github.denegas.model.dto.PageResponseDto;
import com.github.denegas.model.entity.History;
import com.github.denegas.model.exception.AlreadyExistsException;
import com.github.denegas.model.exception.NotFoundException;
import com.github.denegas.model.mapper.HistoryMapper;
import com.github.denegas.model.repository.HistoryRepository;

import org.hibernate.exception.ConstraintViolationException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class HistoryService {
    private final HistoryRepository historyRepository;
    private final HistoryMapper historyMapper;
    private final UserService userService;

    @Autowired
    public HistoryService(HistoryRepository historyRepository, HistoryMapper historyMapper, UserService userService) {
        this.historyRepository = historyRepository;
        this.historyMapper = historyMapper;
        this.userService = userService;
    }

    @Transactional(readOnly = true)
    public PageResponseDto<HistoryResponseDto> findAll(Integer limit, Integer offset) {
        List<History> histories = historyRepository.findAll(limit, offset);
        List<HistoryResponseDto> historyResponseDtos = historyMapper.toDtoList(histories);
        Long totalElements = historyRepository.count();

        return new PageResponseDto<>(historyResponseDtos, limit, offset, totalElements);
    }

    @Transactional(readOnly = true)
    public HistoryResponseDto findById(Long id) {
        History history = historyRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("history not found"));

        return historyMapper.toDto(history);
    }

    @Transactional
    public void deleteByIdAndCurrentUserId(Long id, Long currentUserId) {
        History history = historyRepository.findById(id).orElseThrow(() -> new NotFoundException("not found deleting history"));
        if (!currentUserId.equals(history.getUser().getId())){
            throw new AccessDeniedException("must be owner of that history");
        }
        historyRepository.delete(id);
    }

    @Transactional
    @PreAuthorize("#userId == principal.id")
    public HistoryResponseDto createByUserId(HistoryRequestDto historyRequestDto, Long userId) {
        validateUserExists(userId);

        History historyToBeCreated = historyMapper.toEntity(historyRequestDto);
        History createdHistory;
        try {
            createdHistory = historyRepository.save(historyToBeCreated, userId);
        } catch (ConstraintViolationException e) {
            throw new AlreadyExistsException("creating history with the same title already exists on this account");
        }
        return historyMapper.toDto(createdHistory);
    }

    @Transactional(readOnly = true)
    public PageResponseDto<HistoryResponseDto> findAllByUserId(Long userId, Integer limit, Integer offset) {
        validateUserExists(userId);

        List<History> histories = historyRepository.findAllByUserId(userId, limit, offset);
        Long totalElements = historyRepository.countPerUser(userId);
        List<HistoryResponseDto> historyResponseDtos = historyMapper.toDtoList(histories);

        return new PageResponseDto<>(historyResponseDtos, limit, offset, totalElements);
    }

    @Transactional(readOnly = true)
    public PageResponseDto<HistoryResponseDto> findAllByTitle(String title, Integer limit, Integer offset) {
        List<History> histories = historyRepository.findAllByTitle(title, limit, offset);
        Long totalElements = historyRepository.countByTitle(title);

        List<HistoryResponseDto> historyResponseDtos = historyMapper.toDtoList(histories);

        return new PageResponseDto<>(historyResponseDtos, limit, offset, totalElements);
    }

    @Transactional(readOnly = true)
    public HistoryResponseDto findByUserIdAndTitle(Long userId, String title) {
        validateUserExists(userId);

        History history = historyRepository.findByUserIdAndTitle(userId, title)
                .orElseThrow(() -> new NotFoundException("history not found"));

        return historyMapper.toDto(history);
    }

    private void validateUserExists(Long userId) {
        if (!userService.existsById(userId)) {
            throw new NotFoundException("User not found");
        }
    }
}
