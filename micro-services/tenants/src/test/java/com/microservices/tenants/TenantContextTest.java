package com.microservices.tenants;

import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.Test;

import com.microservices.tenants.context.TenantContext;

class TenantContextTest {

    @Test
    void shouldSetAndClearTenant() {
        TenantContext.setTenantId("tenant_a");
        assertEquals("tenant_a", TenantContext.getTenantId());

        TenantContext.clear();
        assertNull(TenantContext.getTenantId());
    }
}