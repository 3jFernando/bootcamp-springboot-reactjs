package com.microservices.soluquim_core.model.dto;

import com.microservices.soluquim_core.model.Role;

import java.util.List;
import java.util.UUID;

import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UserRequestDTO {

    private UUID tenantId;
    private String name;
    private String email;
    private Role role = Role.USER;
    private String avatar;
    private String status = "1";
    private String password;

}
