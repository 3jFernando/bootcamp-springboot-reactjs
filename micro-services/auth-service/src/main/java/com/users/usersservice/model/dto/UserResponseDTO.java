package com.users.usersservice.model.dto;

import java.util.List;
import java.util.UUID;

import com.users.usersservice.model.Role;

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
    private String name;
    private String email;
    private Role role;
    private String avatar;
    private String status;
    private UUID tenantId;

}
