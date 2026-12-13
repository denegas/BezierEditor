package com.github.denegas.controller;

import com.github.denegas.model.dto.HistoryResponseDto;
import com.github.denegas.model.service.HistoryService;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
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

    @GetMapping("/{id}")
    public HistoryResponseDto findById(@PathVariable("id")
                                       @NotNull(message = "history id is required")
                                       @Positive(message = "id must be positive")
                                       Long id) {
        return historyService.findById(id);
    }

    @GetMapping(params = "!title")
    public List<HistoryResponseDto> findAll() {
        return historyService.findAll();
    }

    @GetMapping(params = "title")
    public List<HistoryResponseDto> findAllByTitle(@RequestParam("title")
                                                   @NotBlank(message = "title is required")
                                                   @Size(min = 3, max = 50, message = "history title length must be between 3 and 50")
                                                   String title) {
        return historyService.findAllByTitle(title);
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
