package com.microservices.tenant_service.model;

import java.util.UUID;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "products") // public.products
public class ProductEntity {

    @Id
    private UUID id;
    private String name;

}
