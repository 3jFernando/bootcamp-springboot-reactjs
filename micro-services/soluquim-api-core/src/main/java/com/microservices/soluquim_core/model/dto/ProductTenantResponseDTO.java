package com.microservices.soluquim_core.model.dto;

import java.util.UUID;

public record ProductTenantResponseDTO(
    Long id,
    UUID productId,
    String status,
    String name
) {}
