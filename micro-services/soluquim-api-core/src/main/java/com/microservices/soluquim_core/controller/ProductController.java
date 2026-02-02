package com.microservices.soluquim_core.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.context.MessageSource;
import org.springframework.context.i18n.LocaleContextHolder;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.microservices.soluquim_core.model.Product;
import com.microservices.soluquim_core.model.dto.CreateProductRequestDTO;
import com.microservices.soluquim_core.model.dto.GetProductByIdRequestDTO;
import com.microservices.soluquim_core.model.dto.ProductResponseDTO;
import com.microservices.soluquim_core.model.dto.ResponseDTO;
import com.microservices.soluquim_core.model.dto.UpdateProductRequestDTO;
import com.microservices.soluquim_core.service.ProductService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;
    private final MessageSource messageSource;

    @GetMapping
    public ResponseEntity<ResponseDTO> all() {
        List<Product> products = productService.getAllProducts();

        ResponseDTO responseDTO = ResponseDTO.builder()
                .message(messageSource.getMessage("products.message.loadAll.success", null,
                        LocaleContextHolder.getLocale()))
                .data(products)
                .build();
        return ResponseEntity.ok(responseDTO);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ResponseDTO> getById(@PathVariable UUID id) {
        ProductResponseDTO productResponseDTO = productService.getById(id);
        ResponseDTO responseDTO = ResponseDTO.builder()
                .message(messageSource.getMessage("products.message.getById.success", null,
                        LocaleContextHolder.getLocale()))
                .data(productResponseDTO)
                .build();
        return ResponseEntity.ok(responseDTO);
    }

    @PostMapping
    public ResponseEntity<ResponseDTO> create(@RequestBody CreateProductRequestDTO product) {
        ProductResponseDTO productResponseDTO = productService.createProduct(product);
        ResponseDTO responseDTO = ResponseDTO.builder()
                .message(messageSource.getMessage("products.message.create.success", null,
                        LocaleContextHolder.getLocale()))
                .data(productResponseDTO)
                .build();
        return ResponseEntity.status(HttpStatus.CREATED).body(responseDTO);
    }

    @PatchMapping("/{id}")
    public ResponseEntity<ResponseDTO> update(@PathVariable UUID id, @RequestBody UpdateProductRequestDTO product) {
        ProductResponseDTO productResponseDTO = productService.updateProduct(id, product);
        ResponseDTO responseDTO = ResponseDTO.builder()
                .message(messageSource.getMessage("products.message.update.success", null, LocaleContextHolder.getLocale()))
                .data(productResponseDTO)
                .build();
        return ResponseEntity.ok(responseDTO);
    }

}