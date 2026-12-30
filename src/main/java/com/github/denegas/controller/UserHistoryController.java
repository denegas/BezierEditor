package com.github.denegas.controller;

import com.github.denegas.model.dto.HistoryResponseDto;
import com.github.denegas.model.dto.PageResponseDto;
import com.github.denegas.model.service.HistoryService;
import com.github.denegas.security.UserDetailsImpl;
import jakarta.validation.constraints.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;


@RestController
public class UserHistoryController {
    private final HistoryService historyService;

    @Autowired
    public UserHistoryController(HistoryService historyService) {
        this.historyService = historyService;
    }

    @GetMapping(path = "/users/{userId}/histories", params = "!title")
    public PageResponseDto<HistoryResponseDto> findAllByUserId(@PathVariable("userId")
                                                               @Positive(message = "user id must be positive")
                                                               @NotNull(message = "user id is required")
                                                               Long userId,

                                                               @RequestParam(name = "limit", defaultValue = "20")
                                                               @Min(value = 1, message = "limit must be greater than zero")
                                                               @Max(value = 100, message = "max limit is 100")
                                                               Integer limit,

                                                               @RequestParam(name = "offset", defaultValue = "0")
                                                               @Min(value = 0, message = "offset must be at least zero")
                                                               Integer offset) {

        return historyService.findAllByUserId(userId, limit, offset);
    }

    @GetMapping(path = "/users/{userId}/histories", params = "title")
    public HistoryResponseDto findByUserIdAndTitle(@PathVariable("userId")
                                                   @Positive(message = "user id must be positive")
                                                   @NotNull(message = "user id is required")
                                                   Long userId,

                                                   @RequestParam("title")
                                                   @NotBlank(message = "history title should not be blank")
                                                   @Size(min = 3, max = 50, message = "history title length must be between 3 and 50")
                                                   String title) {

        return historyService.findByUserIdAndTitle(userId, title);
    }

    @GetMapping(path = "users/me/histories", params = "!title")
    public PageResponseDto<HistoryResponseDto> findAllOwn(@AuthenticationPrincipal UserDetailsImpl currentUserDetails,

                                                          @RequestParam(name = "limit", defaultValue = "20")
                                                          @Min(value = 1, message = "limit must be greater than zero")
                                                          @Max(value = 100, message = "max limit is 100")
                                                          Integer limit,

                                                          @RequestParam(name = "offset", defaultValue = "0")
                                                          @Min(value = 0, message = "offset must be at least zero")
                                                          Integer offset) {

        return historyService.findAllByUserId(currentUserDetails.getId(), limit, offset);
    }

    @GetMapping(path = "users/me/histories", params = "title")
    public HistoryResponseDto findOwnByTitle(@AuthenticationPrincipal UserDetailsImpl currentUserDetails,

                                             @RequestParam("title")
                                             @NotBlank(message = "history title should not be blank")
                                             @Size(min = 3, max = 50, message = "history title length must be between 3 and 50")
                                             String title) {

        return historyService.findByUserIdAndTitle(currentUserDetails.getId(), title);
    }


}
