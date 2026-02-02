package com.microservices.soluquim_core.repository;

import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import com.microservices.soluquim_core.model.ProductTenant;

public interface ProductTenantJpaRepository extends JpaRepository<ProductTenant, Long> {
    Optional<ProductTenant> findFirstByProductId(UUID productId);
}
