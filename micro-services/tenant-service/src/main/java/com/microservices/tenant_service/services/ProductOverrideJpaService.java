package com.microservices.tenant_service.services;

import java.util.List;
import com.microservices.tenant_service.model.ProductOverrideEntity;
import com.microservices.tenant_service.model.dto.ProductDetailResponseDTO;

public interface ProductOverrideJpaService {

    List<ProductOverrideEntity> findAll();

    String save(ProductOverrideEntity productOverride);

    List<ProductDetailResponseDTO> findAllWithDetails();

}
