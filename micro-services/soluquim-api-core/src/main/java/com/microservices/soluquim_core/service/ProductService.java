package com.microservices.soluquim_core.service;

import java.util.List;
import java.util.UUID;

import com.microservices.soluquim_core.model.Product;
import com.microservices.soluquim_core.model.dto.CreateProductRequestDTO;
import com.microservices.soluquim_core.model.dto.ProductResponseDTO;
import com.microservices.soluquim_core.model.dto.UpdateProductRequestDTO;

public interface ProductService {

    public List<Product> getAllProducts();

    ProductResponseDTO createProduct(CreateProductRequestDTO product);

    ProductResponseDTO getById(UUID id);

    ProductResponseDTO updateProduct(UUID id, UpdateProductRequestDTO product);

}
