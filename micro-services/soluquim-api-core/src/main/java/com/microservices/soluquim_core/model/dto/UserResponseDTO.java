package com.microservices.soluquim_core.model.dto;

import java.util.List;
import java.util.UUID;

import com.microservices.soluquim_core.model.Role;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UserResponseDTO {

    private Long id;
    private UUID tenantId;
    private String name;
    private String email;
    private Role role;
    private String avatar;
    private String status;    

}
