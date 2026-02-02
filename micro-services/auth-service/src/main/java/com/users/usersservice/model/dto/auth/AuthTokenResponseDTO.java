package com.users.usersservice.model.dto.auth;

import java.util.List;

import com.users.usersservice.model.dto.UserResponseDTO;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.Getter;
import lombok.Setter;

@Data
@Getter
@Setter
@AllArgsConstructor
@Builder
public class AuthTokenResponseDTO {

    private String token;
    private String schemaName;
    private UserResponseDTO userResponseDTO;
    private List<String> permissions;


}
