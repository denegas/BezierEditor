package com.github.denegas.model.service;

import com.github.denegas.model.dto.HistoryRequestDto;
import com.github.denegas.model.dto.HistoryResponseDto;
import com.github.denegas.model.entity.History;
import com.github.denegas.model.exception.AlreadyExistsException;
import com.github.denegas.model.exception.NotFoundException;
import com.github.denegas.model.mapper.HistoryMapper;
import com.github.denegas.model.repository.HistoryRepository;
import jakarta.persistence.EntityNotFoundException;
import org.hibernate.exception.ConstraintViolationException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class HistoryService {
    private final HistoryRepository historyRepository;
    private final HistoryMapper historyMapper;

    @Autowired
    public HistoryService(HistoryRepository historyRepository, HistoryMapper historyMapper) {
        this.historyRepository = historyRepository;
        this.historyMapper = historyMapper;
    }

    @Transactional
    public List<HistoryResponseDto> findAll() {
        List<History> histories = historyRepository.findAll();

        return historyMapper.toDtoList(histories);
    }

    @Transactional
    public HistoryResponseDto findById(Long id) {
        History history = historyRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("history not found"));

        return historyMapper.toDto(history);
    }

    @Transactional
    public void deleteById(Long id) {
        try {
            historyRepository.delete(id);
        } catch (EntityNotFoundException e) {
            throw new NotFoundException("not found deleting history");
        }
    }

    @Transactional
    public HistoryResponseDto createByUserId(HistoryRequestDto historyRequestDto, Long userId) {
        History historyToBeCreated = historyMapper.toEntity(historyRequestDto);
        History createdHistory;
        try {
            createdHistory = historyRepository.save(historyToBeCreated, userId);
        } catch (ConstraintViolationException e) {
            throw new AlreadyExistsException("creating history with the same title already exists on this account");
        }
        return historyMapper.toDto(createdHistory);
    }

    @Transactional
    public List<HistoryResponseDto> findAllByUserId(Long userId) {
        List<History> histories = historyRepository.findAllByUserId(userId);

        return historyMapper.toDtoList(histories);
    }

    @Transactional
    public HistoryResponseDto findByUserIdAndTitle(Long userId, String title) {
        History history = historyRepository.findByUserIdAndTitle(userId, title)
                .orElseThrow(() -> new NotFoundException("history not found"));

        return historyMapper.toDto(history);
    }
}
