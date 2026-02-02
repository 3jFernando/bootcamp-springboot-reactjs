package com.users.usersservice.repository;

import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.users.usersservice.model.Tenant;

public interface TenantJpaRepository extends JpaRepository<Tenant, UUID> {

    Optional<Tenant> findByTenantId(UUID tenantId);

}
