package com.microservices.soluquim_core.repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.microservices.soluquim_core.model.Tenant;

public interface TenantJpaRepository extends JpaRepository<Tenant, UUID> {

    boolean existsByDbName(String dbName);

    Optional<Tenant> findByTenantId(UUID tenantId);

}
