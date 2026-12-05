package com.github.denegas.model.validator;


import org.springframework.stereotype.Component;

import java.util.regex.Pattern;

@Component
public class UserValidator {
    private static final Pattern PASSWORD_PATTERN = Pattern.compile("^(?=.*[A-Z])(?=.*[0-9])(?=.*[!?@#$%&*\\-_.])[a-zA-Z0-9!?@#$%&*\\-_.]{8,64}$");
    private static final Pattern USERNAME_PATTERN = Pattern.compile("^[a-zA-Z0-9_-]{3,20}$");

    public boolean isValidUsername(String username) {
        if (isInvalid(username)) {
            return false;
        }
        return USERNAME_PATTERN.matcher(username).matches();
    }

    public boolean isValidPassword(String password) {
        if (isInvalid(password)) {
            return false;
        }
        return PASSWORD_PATTERN.matcher(password).matches();
    }


    private boolean isInvalid(String param) {
        return param == null || param.isBlank();
    }
}

