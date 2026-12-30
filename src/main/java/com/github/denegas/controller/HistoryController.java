package com.github.denegas.controller;

import com.github.denegas.model.dto.HistoryRequestDto;
import com.github.denegas.model.dto.HistoryResponseDto;
import com.github.denegas.model.dto.PageResponseDto;
import com.github.denegas.model.service.HistoryService;
import com.github.denegas.security.UserDetailsImpl;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;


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
    public PageResponseDto<HistoryResponseDto> findAll(@RequestParam(name = "limit", defaultValue = "20")
                                                       @Min(value = 1, message = "limit must be greater than zero")
                                                       @Max(value = 100, message = "max limit is 100")
                                                       Integer limit,

                                                       @RequestParam(name = "offset", defaultValue = "0")
                                                       @Min(value = 0, message = "offset must be at least zero")
                                                       Integer offset) {
        return historyService.findAll(limit, offset);
    }

    @GetMapping(params = "title")
    public PageResponseDto<HistoryResponseDto> findAllByTitle(@RequestParam("title")
                                                              @NotBlank(message = "title is required")
                                                              @Size(min = 3, max = 50, message = "history title length must be between 3 and 50")
                                                              String title,

                                                              @RequestParam(name = "limit", defaultValue = "20")
                                                              @Min(value = 1, message = "limit must be greater than zero")
                                                              @Max(value = 100, message = "max limit is 100")
                                                              Integer limit,

                                                              @RequestParam(name = "offset", defaultValue = "0")
                                                              @Min(value = 0, message = "offset must be at least zero")
                                                              Integer offset) {

        return historyService.findAllByTitle(title, limit, offset);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteById(@PathVariable("id")
                           @NotNull(message = "history id is required")
                           @Positive(message = "id must be positive")
                           Long id,

                           @AuthenticationPrincipal
                           UserDetailsImpl currentUserDetails) {
        historyService.deleteByIdAndCurrentUserId(id, currentUserDetails.getId());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public HistoryResponseDto create(@RequestBody @Valid HistoryRequestDto historyRequestDto,

                                     @AuthenticationPrincipal UserDetailsImpl currentUserDetails) {

        return historyService.createByUserId(historyRequestDto, currentUserDetails.getId());
    }
}
