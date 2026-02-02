package com.microservices.soluquim_core.model.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

import com.microservices.soluquim_core.model.Tenant;
import com.microservices.soluquim_core.model.dto.TenantResponseDTO;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface TenantMapper {

    TenantResponseDTO toDto(Tenant tenant);

    Tenant toEntity(TenantResponseDTO tenantResponseDTO);

}
