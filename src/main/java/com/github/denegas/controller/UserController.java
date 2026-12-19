package com.github.denegas.controller;


import com.github.denegas.model.dto.UserPatchDto;
import com.github.denegas.model.dto.UserRequestDto;
import com.github.denegas.model.dto.UserResponseDto;
import com.github.denegas.model.service.UserService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
public class UserController {
    private final UserService userService;

    @Autowired
    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public List<UserResponseDto> findUsers(@RequestParam(name = "limit", defaultValue = "20")
                                           @Min(value = 1, message = "limit must be greater than zero")
                                           @Max(value = 100, message = "max limit is 100")
                                           Integer limit,

                                           @RequestParam(name = "offset", defaultValue = "0")
                                           @Min(value = 0, message = "offset must be at least zero")
                                           Integer offset
                                           ) {
        return userService.findAll(limit, offset);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public UserResponseDto create(@RequestBody @Valid UserRequestDto userRequestDto) {
        return userService.create(userRequestDto);
    }

    @GetMapping("/{id}")
    public UserResponseDto findById(@PathVariable("id")
                                    @Positive(message = "id must be positive")
                                    @NotNull(message = "id is required")
                                    Long id) {
        return userService.findById(id);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteById(@PathVariable("id")
                           @Positive(message = "id must be positive")
                           @NotNull(message = "id is required")
                           Long id) {
        userService.deleteById(id);
    }

    @PatchMapping("/{id}")
    public void updateById(@RequestBody UserPatchDto userPatchDto,
                           @PathVariable("id")
                           @Positive(message = "id must be positive")
                           @NotNull(message = "id is required")
                           Long id) {

        userService.updateById(userPatchDto, id);
    }

}
