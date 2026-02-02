package com.users.usersservice.controller;

import com.users.usersservice.model.dto.ErrorDTO;
import com.users.usersservice.model.exception.TenantOrUserNoAvailablesException;
import com.users.usersservice.model.exception.UserNotFoundException;

import org.springframework.context.MessageSource;
import org.springframework.context.i18n.LocaleContextHolder;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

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
                Locale locale = LocaleContextHolder.getLocale();
                List<String> details = e.getBindingResult().getFieldErrors().stream()
                                .map(error -> {
                                        String msg = error.getDefaultMessage();
                                        if (msg != null && msg.startsWith("{") && msg.endsWith("}")) {
                                                String key = msg.substring(1, msg.length() - 1);
                                                msg = messageSource.getMessage(key, error.getArguments(), msg, locale);
                                        }
                                        return error.getField() + ": " + msg;
                                })
                                .toList();

                String messageError = messageSource.getMessage("message.exception.validationFailed", null, locale);

                return new ResponseEntity<>(
                                ErrorDTO.builder().errorCode("USR-400").errorMessage(messageError)
                                                .details(details)
                                                .dateTime(LocalDateTime.now()).build(),
                                HttpStatus.BAD_REQUEST);
        }

        @ExceptionHandler(value = { UserNotFoundException.class })
        public ResponseEntity<ErrorDTO> handlerUserNotFoundException(UserNotFoundException e) {
                String translatedMessage = messageSource.getMessage("users.exception.UserNotFound.message", null,
                                e.getMessage(), LocaleContextHolder.getLocale());
                return new ResponseEntity<>(ErrorDTO.builder()
                                .errorCode("ERR-404")
                                .errorMessage(translatedMessage)
                                .details(List.of(translatedMessage))
                                .dateTime(LocalDateTime.now())
                                .build(),
                                HttpStatus.NOT_FOUND);
        }

        @ExceptionHandler(value = { TenantOrUserNoAvailablesException.class })
        public ResponseEntity<ErrorDTO> handlerTenantOrUserNoAvailablesException(TenantOrUserNoAvailablesException e) {
                String translatedMessage = messageSource.getMessage("users.exception.TenantOrUserNoAvailablesException.message", null,
                                e.getMessage(), LocaleContextHolder.getLocale());
                return new ResponseEntity<>(ErrorDTO.builder()
                                .errorCode("ERR-404")
                                .errorMessage(translatedMessage)
                                .details(List.of(translatedMessage))
                                .dateTime(LocalDateTime.now())
                                .build(),
                                HttpStatus.NOT_FOUND);
        }

        @ExceptionHandler(value = { DataIntegrityViolationException.class })
        public ResponseEntity<ErrorDTO> handlerDataIntegrityViolationException(DataIntegrityViolationException e) {
                return new ResponseEntity<>(
                                ErrorDTO.builder()
                                                .errorCode("ERR-409")
                                                .errorMessage("Error de integridad")
                                                .details(List.of(e.getMessage()))
                                                .dateTime(LocalDateTime.now())
                                                .build(),
                                HttpStatus.CONFLICT);
        }

        @ExceptionHandler(value = { Exception.class })
        public ResponseEntity<ErrorDTO> handlerErrors(Exception e) {
                List<String> details = List.of(e.getMessage());
                return new ResponseEntity<>(
                                ErrorDTO.builder()
                                                .errorCode("ERR-500")
                                                .errorMessage("Error inesperado")
                                                .details(details)
                                                .dateTime(LocalDateTime.now())
                                                .build(),
                                HttpStatus.INTERNAL_SERVER_ERROR);
        }

}
