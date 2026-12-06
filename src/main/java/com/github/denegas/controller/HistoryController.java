package com.github.denegas.controller;

import com.github.denegas.model.dto.HistoryRequestDto;
import com.github.denegas.model.dto.HistoryResponseDto;
import com.github.denegas.model.service.HistoryService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/histories")
public class HistoryController {
    private final HistoryService historyService;

    @Autowired
    public HistoryController(HistoryService historyService) {
        this.historyService = historyService;
    }

    @GetMapping
    public List<HistoryResponseDto> findAll() {
        return historyService.findAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public HistoryResponseDto create(@RequestBody @Valid HistoryRequestDto historyRequestDto) {
        return historyService.create(historyRequestDto);
    }

    @GetMapping("/{id}")
    public HistoryResponseDto findById(@PathVariable("id")
                                       @NotNull(message = "history id is required")
                                       @Positive(message = "id must be positive")
                                       Long id) {
        return historyService.findById(id);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteById(@PathVariable("id")
                           @NotNull(message = "history id is required")
                           @Positive(message = "id must be positive")
                           Long id) {
        historyService.deleteById(id);
    }

}
