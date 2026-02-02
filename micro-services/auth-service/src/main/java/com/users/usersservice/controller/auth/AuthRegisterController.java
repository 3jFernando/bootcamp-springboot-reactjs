package com.users.usersservice.controller.auth;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.users.usersservice.model.dto.auth.AuthRegisterRequestDTO;
import com.users.usersservice.model.dto.auth.AuthTokenResponseDTO;
import com.users.usersservice.service.AuthService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthRegisterController {

    private final AuthService authService;
    
    @PostMapping("/register")
    public ResponseEntity<AuthTokenResponseDTO> register(@RequestBody AuthRegisterRequestDTO authRegisterRequestDTO) {
        AuthTokenResponseDTO authTokenResponseDTO = authService.register(authRegisterRequestDTO);
        return ResponseEntity.ok(authTokenResponseDTO);
    }
    
}
