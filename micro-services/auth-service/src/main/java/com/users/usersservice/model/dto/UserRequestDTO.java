package com.users.usersservice.model.dto;

import com.users.usersservice.model.Role;

import java.util.List;
import java.util.UUID;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UserRequestDTO {

    @NotBlank(message = "{users.validation.NotBlank.message}")
    private UUID tenantId;

    @NotBlank(message = "{users.validation.NotBlank.message}")
    // @Size(min = 2, max = 20)
    private String name;

    @NotBlank(message = "{users.validation.NotBlank.message}")
    @Email(message = "{users.validation.Email.message}")
    private String email;

    //@NotBlank(message = "{users.validation.NotNull.message}")
    private Role role = Role.USER;
    private String avatar;
    private String status = "1";

    //@NotBlank(message = "{users.validation.NotBlank.message}")
    private String password;

}
