package com.microservices.tenant_service.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.microservices.tenant_service.model.dto.ResponseDTO;
import com.microservices.tenant_service.services.ProductOverrideJpaService;

import lombok.RequiredArgsConstructor;


@RestController
@RequestMapping("/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductOverrideJpaService productOverrideJpaService;
    
    @GetMapping
    public ResponseEntity<ResponseDTO> all() {
        ResponseDTO responseDTO = ResponseDTO.builder()
                .message("Productos cargados exitosamente")
                .data(productOverrideJpaService.findAll())
                .build();
        return ResponseEntity.status(HttpStatus.OK).body(responseDTO);
    }

    @GetMapping("/details")
    public ResponseEntity<ResponseDTO> details() {
        ResponseDTO responseDTO = ResponseDTO.builder()
                .message("Productos cargados exitosamente")
                .data(productOverrideJpaService.findAllWithDetails())
                .build();
        return ResponseEntity.status(HttpStatus.OK).body(responseDTO);
    }
      
}