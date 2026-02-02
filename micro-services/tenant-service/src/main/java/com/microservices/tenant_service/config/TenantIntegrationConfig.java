package com.microservices.tenant_service.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.beans.factory.annotation.Qualifier;

import javax.sql.DataSource;

import org.springframework.boot.autoconfigure.jdbc.DataSourceProperties;
import org.springframework.boot.web.servlet.FilterRegistrationBean;

import com.microservices.tenants.datasource.SchemaAwareDataSource;
import com.microservices.tenants.filter.TenantFilter;

@Configuration
public class TenantIntegrationConfig {

    @Bean(name = "baseDataSource")
    public DataSource baseDataSource(DataSourceProperties props) {
        return props.initializeDataSourceBuilder().build();
    }

    @Bean
    @Primary
    public DataSource dataSource(@Qualifier("baseDataSource") DataSource base) {
        return new SchemaAwareDataSource(base, "public");
    }

    @Bean
    public FilterRegistrationBean<TenantFilter> tenantFilter() {
        FilterRegistrationBean<TenantFilter> reg = new FilterRegistrationBean<>();
        reg.setFilter(new TenantFilter());
        reg.setOrder(1);
        return reg;
    }
}