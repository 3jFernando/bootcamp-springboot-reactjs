package com.users.usersservice.model.dto.auth;

import java.util.UUID;

import javax.management.relation.Role;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthRegisterRequestDTO {
    private String name;
    private String email;
    private String password;
    private UUID tenantId;
}
