package com.microservices.soluquim_core.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.microservices.soluquim_core.model.Product;

@Repository
public interface ProductJpaRepository extends JpaRepository<Product, UUID> {

}
