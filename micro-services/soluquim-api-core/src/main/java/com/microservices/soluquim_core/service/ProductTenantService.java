package com.microservices.soluquim_core.service;

import java.util.List;

import com.microservices.soluquim_core.model.dto.CreateProductTenantRequestDTO;
import com.microservices.soluquim_core.model.dto.ProductTenantResponseDTO;

public interface ProductTenantService {

    ProductTenantResponseDTO assignProductToTenant(CreateProductTenantRequestDTO createProductTenantRequestDTO);

}
