package com.microservices.tenant_service.services.implementation;

import java.util.List;
import org.springframework.stereotype.Service;

import com.microservices.tenant_service.model.ProductOverrideEntity;
import com.microservices.tenant_service.model.dto.ProductDetailResponseDTO;
import com.microservices.tenant_service.repository.ProductOverrideJpaRepository;
import com.microservices.tenant_service.services.ProductOverrideJpaService;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductOverrideJpaImpl implements ProductOverrideJpaService {

    private final ProductOverrideJpaRepository productOverrideJpaRepository;

    @Override
    public List<ProductOverrideEntity> findAll() {
        return productOverrideJpaRepository.findAll()
                .stream()
                .map(e -> new ProductOverrideEntity(
                        e.getId(),
                        e.getProductId(),
                        e.getStatus()))
                .toList();
    }

    @Override
    public List<ProductDetailResponseDTO> findAllWithDetails() {
        return productOverrideJpaRepository.findAllWithDetails()
                .stream()
                .map(dto -> new ProductDetailResponseDTO(
                        dto.id(),
                        dto.productId(),
                        dto.name(),
                        dto.status()))
                .toList();
    }

    @Override
    @Transactional
    public String save(ProductOverrideEntity productOverrideEntity) {

        ProductOverrideEntity productOverride = new ProductOverrideEntity();
        productOverride.setProductId(productOverrideEntity.getProductId());

        productOverrideJpaRepository.save(productOverride);
        return "Product override saved successfully";
    }

}
