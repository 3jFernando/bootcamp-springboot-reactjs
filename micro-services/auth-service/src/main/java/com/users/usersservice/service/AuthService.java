package com.users.usersservice.service;

import com.users.usersservice.model.dto.auth.AuthLoginRequestDTO;
import com.users.usersservice.model.dto.auth.AuthRegisterRequestDTO;
import com.users.usersservice.model.dto.auth.AuthTokenResponseDTO;

public interface AuthService {

    AuthTokenResponseDTO register(AuthRegisterRequestDTO request);
    AuthTokenResponseDTO login(AuthLoginRequestDTO request);

}
