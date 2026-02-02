package com.microservices.tenants.filter;

import java.io.IOException;
import java.sql.Connection;
import java.sql.Statement;

import javax.sql.DataSource;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.jdbc.datasource.DataSourceUtils;
import org.springframework.web.filter.OncePerRequestFilter;

import com.microservices.tenants.context.TenantContext;

public class SchemaRoutingFilter extends OncePerRequestFilter {

    private final DataSource dataSource;
    private final String defaultSchema;

    public SchemaRoutingFilter(DataSource dataSource, String defaultSchema) {
        this.dataSource = dataSource;
        this.defaultSchema = defaultSchema;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        String tenant = TenantContext.getTenantId();
        Connection connection = DataSourceUtils.getConnection(dataSource);

        try (Statement stmt = connection.createStatement()) {

            if (tenant != null && !tenant.isBlank()) {
                stmt.execute("SET search_path TO " + tenant + "," + defaultSchema);
            } else {
                stmt.execute("SET search_path TO " + defaultSchema);
            }

            filterChain.doFilter(request, response);

        } catch (Exception e) {
            throw new ServletException(e);
        } finally {
            try (Statement stmt = connection.createStatement()) {
                stmt.execute("SET search_path TO " + defaultSchema);
            } catch (Exception ignored) {}

            DataSourceUtils.releaseConnection(connection, dataSource);
        }
    }
}