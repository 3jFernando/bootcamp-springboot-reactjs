package com.microservices.tenants;

import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;

import com.microservices.tenants.context.TenantContext;
import com.microservices.tenants.filter.TenantFilter;

import jakarta.servlet.FilterChain;

public class TenantFilterTest {

    @Test
    void shouldReadTenantFromHeader() throws Exception {
        TenantFilter filter = new TenantFilter();

        MockHttpServletRequest request = new MockHttpServletRequest();
        request.addHeader("X-Tenant-Id", "tenant_a");

        MockHttpServletResponse response = new MockHttpServletResponse();
        FilterChain chain = (req, res) -> {
            assertEquals("tenant_a", TenantContext.getTenantId());
        };

        filter.doFilter(request, response, chain);
    }

}
