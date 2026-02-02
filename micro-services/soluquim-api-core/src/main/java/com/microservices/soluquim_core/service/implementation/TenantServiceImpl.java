package com.microservices.soluquim_core.service.implementation;

import com.microservices.soluquim_core.exception.TenantExistsFoundException;
import com.microservices.soluquim_core.exception.TenantNotFoundException;
import com.microservices.soluquim_core.model.Role;
import com.microservices.soluquim_core.model.Tenant;
import com.microservices.soluquim_core.model.dto.TenantResponseDTO;
import com.microservices.soluquim_core.model.dto.UpdateTenantRequestDTO;
import com.microservices.soluquim_core.model.dto.UserRequestDTO;
import com.microservices.soluquim_core.model.mapper.TenantMapper;
import com.microservices.soluquim_core.repository.TenantJpaRepository;
import com.microservices.soluquim_core.service.TenantService;
import com.microservices.soluquim_core.service.UserService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import javax.sql.DataSource;

import java.net.URL;
import java.sql.Connection;
import java.sql.Statement;
import java.time.Instant;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.jdbc.core.JdbcTemplate;

import liquibase.Contexts;
import liquibase.Liquibase;
import liquibase.database.Database;
import liquibase.database.DatabaseFactory;
import liquibase.database.jvm.JdbcConnection;
import liquibase.resource.ClassLoaderResourceAccessor;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class TenantServiceImpl implements TenantService {

    private final TenantJpaRepository tenantJpaRepository;
    private final UserService userService;
    private final TenantMapper tenantMapper;
    
    @Qualifier("baseDataSource")
    private final DataSource dataSource;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Override
    @Transactional(readOnly = true)
    public boolean existsByDbName(String dbName) {
        return tenantJpaRepository.existsByDbName(dbName);
    }

    @Override
    @Transactional(readOnly = true)
    public List<TenantResponseDTO> getAllTenants() {
        return tenantJpaRepository.findAll().stream().map(tenant -> tenantMapper.toDto(tenant)).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public TenantResponseDTO findByTenantId(UUID tenantId) {
        Tenant tenant = tenantJpaRepository.findByTenantId(tenantId).orElseThrow(() -> new TenantNotFoundException());
        return tenantMapper.toDto(tenant);
    }

    @Override
    @Transactional
    public TenantResponseDTO updateTenant(UUID tenantId, UpdateTenantRequestDTO updateTenantRequestDTO) {
        Tenant tenant = tenantJpaRepository.findByTenantId(tenantId).orElseThrow(() -> new TenantNotFoundException());
        tenant.setStatus(updateTenantRequestDTO.getStatus());
        return tenantMapper.toDto(tenantJpaRepository.save(tenant));
    }

    public TenantResponseDTO createTenant(String name) {
        String formattedSchema = "tenant_" + name.toLowerCase();

        if (tenantJpaRepository.existsByDbName(formattedSchema)) {
            throw new TenantExistsFoundException(name);
        }

        jdbcTemplate.execute("CREATE SCHEMA " + formattedSchema);

        try {
            
            runTenantLiquibase(formattedSchema);
            
            return createTenantRegister(formattedSchema);
            
        } catch (Exception e) {
            // Logica de compensación: si falla Liquibase o el registro, 
            // DROP SCHEMA para no dejar basura.
            throw new RuntimeException("Error en provisión de tenant", e);
        }
    }

    private void runTenantLiquibase(String schema) {
        try (Connection c = dataSource.getConnection()) {

            Database database = DatabaseFactory.getInstance()
                .findCorrectDatabaseImplementation(new JdbcConnection(c));

            database.setDefaultSchemaName(schema);
            database.setLiquibaseSchemaName(schema);

            Liquibase liquibase = new Liquibase(
                "classpath:db/changelog/tenant/tenant-schema.yaml",
                new ClassLoaderResourceAccessor(),
                database
            );
            
            liquibase.getChangeLogParameters().set("tenant_schema", schema);
            liquibase.update(new Contexts("tenant"));

        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    @Transactional
    public TenantResponseDTO createTenantRegister(String schemaName) {        
        Tenant tenant = Tenant.builder()
                .tenantId(UUID.randomUUID())
                .dbPort("5432")
                .dbHost("localhost")
                .dbName(schemaName)
                .dbUsername("master_user")
                .dbPassword("master_pass")
                .status("ACTIVE")
                .createdAt(Instant.now())
                .build();

        tenant = tenantJpaRepository.save(tenant);
        createUserToTenant(tenant);

        return tenantMapper.toDto(tenant);
    }

    private void createUserToTenant(Tenant tenant) {
        userService.save(UserRequestDTO.builder()
                .tenantId(tenant.getTenantId())
                .name("Usuario administrador Empresa")
                .email(tenant.getDbName() + "@tenant.os")
                .password("123456")
                .role(Role.ADMIN_TENANT) 
                .avatar("https://cdn-icons-png.flaticon.com/512/149/149071.png")
                .status("ACTIVE")               
                .build());
    }

}
