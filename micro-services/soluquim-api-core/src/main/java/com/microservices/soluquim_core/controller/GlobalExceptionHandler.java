package com.microservices.soluquim_core.controller;

import org.springframework.context.MessageSource;
import org.springframework.context.i18n.LocaleContextHolder;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.microservices.soluquim_core.exception.ForbiddenException;
import com.microservices.soluquim_core.exception.ProductNotFoundException;
import com.microservices.soluquim_core.exception.TenantExistsFoundException;
import com.microservices.soluquim_core.exception.TenantNotFoundException;
import com.microservices.soluquim_core.model.dto.ErrorDTO;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Locale;

@RestControllerAdvice // intercepta las exceptions (todas)
public class GlobalExceptionHandler {

    private final MessageSource messageSource;

    public GlobalExceptionHandler(MessageSource messageSource) {
        this.messageSource = messageSource;
    }

    @ExceptionHandler(value = { MethodArgumentNotValidException.class })
    public ResponseEntity<ErrorDTO> handlerValidationErrors(MethodArgumentNotValidException e) {
        List<String> details = e.getBindingResult().getFieldErrors().stream()
                .map(error -> {
                    String msg = error.getDefaultMessage();
                    if (msg != null && msg.startsWith("{") && msg.endsWith("}")) {
                        String key = msg.substring(1, msg.length() - 1);
                        msg = messageSource.getMessage(key, error.getArguments(), msg,
                                LocaleContextHolder.getLocale());
                    }
                    return error.getField() + ": " + msg;
                })
                .toList();

        String messageError = messageSource.getMessage("message.exception.validationFailed", null,
                LocaleContextHolder.getLocale());

        return new ResponseEntity<>(
                ErrorDTO.builder().message(messageError)
                        .errors(details)
                        .build(),
                HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(value = { TenantNotFoundException.class })
    public ResponseEntity<ErrorDTO> handlerUserNotFoundException(TenantNotFoundException e) {
        String messageError = messageSource.getMessage("tenants.exception.TenantNotFound.message", null,
                e.getMessage(), LocaleContextHolder.getLocale());
        return new ResponseEntity<>(ErrorDTO.builder()
                .message(messageError)
                .errors(List.of(e.getMessage()))
                .build(),
                HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(value = { ProductNotFoundException.class })
    public ResponseEntity<ErrorDTO> handlerProductNotFoundException(ProductNotFoundException e) {
        String messageError = messageSource.getMessage("products.exception.ProductNotFound.message", null,
                e.getMessage(), LocaleContextHolder.getLocale());
        return new ResponseEntity<>(ErrorDTO.builder()
                .message(messageError)
                .errors(List.of(e.getMessage()))
                .build(),
                HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(value = { DataIntegrityViolationException.class })
    public ResponseEntity<ErrorDTO> handlerDataIntegrityViolationException(DataIntegrityViolationException e) {
        String messageError = messageSource.getMessage(
                "message.exception.DataIntegrityViolationException.message", null,
                LocaleContextHolder.getLocale());
        return new ResponseEntity<>(
                ErrorDTO.builder()
                        .message(messageError)
                        .errors(List.of(e.getMessage()))
                        .build(),
                HttpStatus.CONFLICT);
    }

    @ExceptionHandler(value = { ForbiddenException.class })
    public ResponseEntity<ErrorDTO> handleForbiddenException(ForbiddenException e) {
        String messageError = messageSource.getMessage("message.exception.ForbiddenException.message", null,
                LocaleContextHolder.getLocale());
        return new ResponseEntity<>(
                ErrorDTO.builder()
                        .message(messageError)
                        .errors(List.of(e.getMessage()))
                        .build(),
                HttpStatus.FORBIDDEN);
    }

    @ExceptionHandler(value = { TenantExistsFoundException.class })
    public ResponseEntity<ErrorDTO> handleTenantExistsFoundException(TenantExistsFoundException e) {
        String messageError = messageSource.getMessage(
                "tenants.exception.TenantExistsFound.message",
                new Object[] { e.getTenantName() },
                LocaleContextHolder.getLocale());
        return new ResponseEntity<>(
                ErrorDTO.builder()
                        .message(messageError)
                        .errors(List.of(e.getMessage()))
                        .build(),
                HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(value = { Exception.class })
    public ResponseEntity<ErrorDTO> handlerErrors(Exception e) {
        String messageError = messageSource.getMessage("message.exception.InternalServerErrorException.message",
                null, LocaleContextHolder.getLocale());
        return new ResponseEntity<>(
                ErrorDTO.builder()
                        .message(messageError)
                        .errors(List.of(e.getMessage()))
                        .build(),
                HttpStatus.INTERNAL_SERVER_ERROR);
    }

}
