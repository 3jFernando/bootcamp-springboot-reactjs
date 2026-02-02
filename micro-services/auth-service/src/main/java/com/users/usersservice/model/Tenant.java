package com.users.usersservice.model;

import java.util.UUID;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "tenants")
@Getter @Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Tenant {

    @Id
    private UUID tenantId;
    private String dbName;
    private String status;

}
