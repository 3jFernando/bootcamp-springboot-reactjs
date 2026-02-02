package com.microservices.tenant_service.repository;

import java.util.List;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.microservices.tenant_service.model.ProductOverrideEntity;
import com.microservices.tenant_service.model.dto.ProductDetailResponseDTO;

public interface ProductOverrideJpaRepository extends JpaRepository<ProductOverrideEntity, Long> {

    @Query("""
        SELECT new com.microservices.tenant_service.model.dto.ProductDetailResponseDTO(po.id, po.productId, p.name, po.status) 
        FROM ProductEntity p
        JOIN ProductOverrideEntity po ON p.id = po.productId
        WHERE po.status = 'ACTIVE'
    """)
    List<ProductDetailResponseDTO> findAllWithDetails();

}
