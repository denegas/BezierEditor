package com.github.denegas.advice;

import com.github.denegas.model.exception.AlreadyExistsException;
import com.github.denegas.model.exception.NotFoundException;
import com.github.denegas.model.exception.WrongPasswordException;
import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.HandlerMethodValidationException;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.servlet.NoHandlerFoundException;

import java.util.Objects;

@RestControllerAdvice
public class GlobalExceptionHandler {
    private static final Log log = LogFactory.getLog(GlobalExceptionHandler.class);

    //TODO: RUN ALL BAD SCENARIOS TESTS, ADD EXCEPTIONS HANDLE, THEN ADD MORE COMPLICATED METHODS, LIKE PATCH, VERIFY PASSWORD

    @ExceptionHandler(NotFoundException.class)
    public ResponseEntity<ErrorResponse> sendNotFound(NotFoundException e) {
        ErrorResponse response = new ErrorResponse(e.getMessage());
        return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(AlreadyExistsException.class)
    public ResponseEntity<ErrorResponse> sendAlreadyExists(AlreadyExistsException e) {
        ErrorResponse response = new ErrorResponse(e.getMessage());

        return new ResponseEntity<>(response, HttpStatus.CONFLICT);
    }

    @ExceptionHandler(HandlerMethodValidationException.class)
    public ResponseEntity<ErrorResponse> sendHandlerMethodValidation(HandlerMethodValidationException e) {
        String message = e.getAllErrors().stream()
                .map(err -> err.getDefaultMessage())
                .filter(Objects::nonNull)
                .findFirst()
                .orElse("Validation error");

        ErrorResponse response = new ErrorResponse(message);

        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }


    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    public ResponseEntity<ErrorResponse> sendMethodArgumentTypeMismatch(MethodArgumentTypeMismatchException e) {
        ErrorResponse response = new ErrorResponse("bad parameters");
        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> sendMethodArgumentNotValid(MethodArgumentNotValidException e) {
        String message = e.getAllErrors().stream()
                .map(err -> err.getDefaultMessage())
                .filter(Objects::nonNull)
                .findFirst()
                .orElse("bad parameters");

        ErrorResponse response = new ErrorResponse(message);

        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(NoHandlerFoundException.class)
    public ResponseEntity<ErrorResponse> sendNoHandlerFound(NoHandlerFoundException e) {
        ErrorResponse response = new ErrorResponse("couldn't find that endpoint");
        return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler
    public ResponseEntity<ErrorResponse> sendWrongPassword(WrongPasswordException e) {
        ErrorResponse response = new ErrorResponse(e.getMessage());

        return new ResponseEntity<>(response,HttpStatus.UNAUTHORIZED);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> sendInternalServerError(Exception e) {
        log.error("server unhandled exception: ", e);
        ErrorResponse response = new ErrorResponse("We have some problems now, please return later");

        return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
    }
}
