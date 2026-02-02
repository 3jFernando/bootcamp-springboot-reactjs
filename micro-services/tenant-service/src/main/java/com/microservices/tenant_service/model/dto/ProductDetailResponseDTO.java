package com.microservices.tenant_service.model.dto;

import java.util.UUID;

public record ProductDetailResponseDTO(
    Long id,
    UUID productId,
    String status,
    String name
) {}
