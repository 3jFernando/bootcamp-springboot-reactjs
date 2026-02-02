package com.microservices.soluquim_core.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.BAD_REQUEST)
public class TenantExistsFoundException extends RuntimeException {

    private final String tenantName;

    public TenantExistsFoundException(String tenantName) {
        super(tenantName);
        this.tenantName = tenantName;
    }

    public String getTenantName() {
        return tenantName;
    }

}
