package com.users.usersservice.controller.auth;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.users.usersservice.model.dto.auth.AuthLoginRequestDTO;
import com.users.usersservice.model.dto.auth.AuthTokenResponseDTO;
import com.users.usersservice.service.AuthService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthLoginController {

    private final AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<AuthTokenResponseDTO> login(@RequestBody AuthLoginRequestDTO authLoginRequestDTO) {
        AuthTokenResponseDTO authTokenResponseDTO = authService.login(authLoginRequestDTO);
        return ResponseEntity.ok(authTokenResponseDTO);
    }

}
