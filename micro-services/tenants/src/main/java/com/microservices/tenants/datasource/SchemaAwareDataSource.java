package com.microservices.tenants.datasource;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.SQLException;
import java.sql.Statement;

import org.springframework.jdbc.datasource.AbstractDataSource;

import com.microservices.tenants.context.TenantContext;

public class SchemaAwareDataSource extends AbstractDataSource {

    private final DataSource delegate;
    private final String defaultSchema;

    public SchemaAwareDataSource(DataSource delegate, String defaultSchema) {
        this.delegate = delegate;
        this.defaultSchema = defaultSchema;
    }

    @Override
    public Connection getConnection() throws SQLException {
        return prepare(delegate.getConnection());
    }

    @Override
    public Connection getConnection(String username, String password) throws SQLException {
        return prepare(delegate.getConnection(username, password));
    }

    private Connection prepare(Connection connection) throws SQLException {
        String tenant = TenantContext.getTenantId();
        try (Statement stmt = connection.createStatement()) {
            if (tenant != null && !tenant.isBlank()) {
                stmt.execute("SET search_path TO " + tenant + "," + defaultSchema);
            } else {
                stmt.execute("SET search_path TO " + defaultSchema);
            }
        }
        return connection;
    }
}