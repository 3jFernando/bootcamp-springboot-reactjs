package com.microservices.soluquim_core.service.implementation;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.microservices.soluquim_core.exception.ProductNotFoundException;
import com.microservices.soluquim_core.exception.TenantNotFoundException;
import com.microservices.soluquim_core.model.Product;
import com.microservices.soluquim_core.model.dto.CreateProductRequestDTO;
import com.microservices.soluquim_core.model.dto.GetProductByIdRequestDTO;
import com.microservices.soluquim_core.model.dto.ProductResponseDTO;
import com.microservices.soluquim_core.model.dto.UpdateProductRequestDTO;
import com.microservices.soluquim_core.repository.ProductJpaRepository;
import com.microservices.soluquim_core.service.ProductService;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final ProductJpaRepository productJpaRepository;

    @Override
    public List<Product> getAllProducts() {
        return productJpaRepository.findAll();
    }

    @Override
    @Transactional
    public ProductResponseDTO createProduct(CreateProductRequestDTO createProductRequestDTO) {
        Product product = new Product();
        product.setName(createProductRequestDTO.getName());
        productJpaRepository.save(product);
        return ProductResponseDTO.builder()
                .id(product.getId())
                .name(product.getName())
                .build();
    }

    @Override
    public ProductResponseDTO getById(UUID id) {
        Product product = productJpaRepository.findById(id).orElseThrow(() -> new ProductNotFoundException());
        return ProductResponseDTO.builder()
                .id(product.getId())
                .name(product.getName())
                .build();
    }

    @Override
    @Transactional
    public ProductResponseDTO updateProduct(UUID id, UpdateProductRequestDTO updateProductRequestDTO) {
        Product product = productJpaRepository.findById(id).orElseThrow(() -> new ProductNotFoundException());
        product.setName(updateProductRequestDTO.getName());
        productJpaRepository.save(product);
        return ProductResponseDTO.builder()
                .id(product.getId())
                .name(product.getName())
                .build();
    }

}
