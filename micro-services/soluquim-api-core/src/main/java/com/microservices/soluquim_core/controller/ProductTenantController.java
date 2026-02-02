package com.microservices.soluquim_core.controller;

import org.springframework.context.MessageSource;
import org.springframework.context.i18n.LocaleContextHolder;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.microservices.soluquim_core.model.dto.CreateProductTenantRequestDTO;
import com.microservices.soluquim_core.model.dto.ProductTenantResponseDTO;
import com.microservices.soluquim_core.model.dto.ResponseDTO;
import com.microservices.soluquim_core.service.ProductTenantService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/products-tenants")
@RequiredArgsConstructor
public class ProductTenantController {

    private final ProductTenantService productTenantService;
    private final MessageSource messageSource;

    @PostMapping
    public ResponseEntity<ResponseDTO> assignProductToTenant(@RequestBody CreateProductTenantRequestDTO createProductTenantRequestDTO) {
        ProductTenantResponseDTO response = productTenantService.assignProductToTenant(createProductTenantRequestDTO);
        
        ResponseDTO responseDTO = ResponseDTO.builder()
                .message(messageSource.getMessage("products-tenants.message.process.success", null,
                        LocaleContextHolder.getLocale()))
                .data(response)
                .build();
        return ResponseEntity.status(HttpStatus.CREATED).body(responseDTO);
    }

}
