package com.microservices.soluquim_core.model.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@AllArgsConstructor
@Builder
public class ErrorDTO {

        private String message;
        private List<String> errors;

}
