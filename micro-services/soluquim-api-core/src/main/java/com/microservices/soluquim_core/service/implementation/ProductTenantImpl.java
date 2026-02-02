package com.microservices.soluquim_core.service.implementation;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.microservices.soluquim_core.exception.ProductNotFoundException;
import com.microservices.soluquim_core.model.ProductTenant;
import com.microservices.soluquim_core.model.dto.CreateProductTenantRequestDTO;
import com.microservices.soluquim_core.model.dto.ProductTenantResponseDTO;
import com.microservices.soluquim_core.repository.ProductTenantJpaRepository;
import com.microservices.soluquim_core.service.ProductTenantService;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductTenantImpl implements ProductTenantService {

    private final ProductTenantJpaRepository productTenantJpaRepository;

    @Override
    @Transactional
    public ProductTenantResponseDTO assignProductToTenant(CreateProductTenantRequestDTO createProductTenantRequestDTO) {

        Optional<ProductTenant> productTenant = productTenantJpaRepository
                .findFirstByProductId(createProductTenantRequestDTO.getProductId());

        String status = "ACTIVE";
        ProductTenant product;

        if (productTenant.isPresent()) {
            product = productTenant.get();
            status = product.getStatus().equals("ACTIVE") ? "INACTIVE" : "ACTIVE";
        } else {
            product = new ProductTenant();            
            product.setProductId(createProductTenantRequestDTO.getProductId());
        }

        product.setStatus(status);
        productTenantJpaRepository.save(product);

        return new ProductTenantResponseDTO(product.getId(), product.getProductId(), status, "");
    }

}
