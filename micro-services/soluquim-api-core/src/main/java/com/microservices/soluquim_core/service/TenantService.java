package com.microservices.soluquim_core.service;

import java.util.List;
import java.util.UUID;

import com.microservices.soluquim_core.model.dto.TenantResponseDTO;
import com.microservices.soluquim_core.model.dto.UpdateTenantRequestDTO;

public interface TenantService {

    TenantResponseDTO createTenant(String tenantName);

    boolean existsByDbName(String dbName);

    List<TenantResponseDTO> getAllTenants();

    TenantResponseDTO findByTenantId(UUID tenantId);

    TenantResponseDTO updateTenant(UUID tenantId, UpdateTenantRequestDTO updateTenantRequestDTO);

}
