package com.users.usersservice.model.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.NOT_FOUND)
public class TenantOrUserNoAvailablesException extends RuntimeException {

    public TenantOrUserNoAvailablesException() {
        super("users.exception.TenantOrUserNoAvailablesException.message");
    }

    public TenantOrUserNoAvailablesException(String message) {
        super(message);
    }

}
