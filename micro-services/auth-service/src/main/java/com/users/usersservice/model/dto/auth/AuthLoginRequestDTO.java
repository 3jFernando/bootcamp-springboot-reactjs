package com.users.usersservice.model.dto.auth;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthLoginRequestDTO {

    private String email;
    private String password;

}
