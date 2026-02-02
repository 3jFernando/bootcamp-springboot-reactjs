package com.users.usersservice.service.impl;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.users.usersservice.model.Role;
import com.users.usersservice.model.Tenant;
import com.users.usersservice.model.User;
import com.users.usersservice.model.dto.auth.AuthLoginRequestDTO;
import com.users.usersservice.model.dto.auth.AuthRegisterRequestDTO;
import com.users.usersservice.model.dto.auth.AuthTokenResponseDTO;
import com.users.usersservice.model.exception.TenantOrUserNoAvailablesException;
import com.users.usersservice.model.exception.UserNotFoundException;
import com.users.usersservice.model.mapper.UserMapper;
import com.users.usersservice.repository.TenantJpaRepository;
import com.users.usersservice.repository.UserRepository;
import com.users.usersservice.service.AuthService;
import com.users.usersservice.service.JwtService;

import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final TenantJpaRepository tenantJpaRepository;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final PasswordEncoder passwordEncoder;
    private final UserMapper userMapper;

    private List<String> getPermissions(User user) {
        return switch (user.getRole()) {
            case Role.ADMIN -> List.of("TENANTS", "USERS", "LOCATIONS", "PRODUCTS");
            case Role.ADMIN_TENANT -> List.of("TENANTS_PERSONAL_READ", "TENANTS_PRODUCTS", "TENANTS_LOCATIONS");
            case Role.USER -> List.of("TENANTS_PERSONAL_READ");
        };
    }
        

    @Override
    @Transactional
    public AuthTokenResponseDTO register(AuthRegisterRequestDTO request) {
        var user = new User();

        user.setName(request.getName());
        user.setTenantId(request.getTenantId());
        user.setEmail(request.getEmail());
        user.setAvatar("avatar");
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(Role.ADMIN);

        userRepository.save(user);

        String jwtToken = jwtService.generateToken(user);

        return AuthTokenResponseDTO.builder()
            .token(jwtToken)
            .build();
    }

    @Override
    public AuthTokenResponseDTO login(AuthLoginRequestDTO authLoginRequestDTO) {
        authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(
                authLoginRequestDTO.getEmail(),
                authLoginRequestDTO.getPassword()
            )
        );

        User user = userRepository.findByEmail(authLoginRequestDTO.getEmail()).orElseThrow(() -> new UserNotFoundException());
        if (user.getTenantId() != null) {
            Optional<Tenant> tenant = tenantJpaRepository.findByTenantId(user.getTenantId());
            if (tenant.isEmpty() || !tenant.get().getStatus().equals("ACTIVE")) {
                throw new TenantOrUserNoAvailablesException();
            }
        }

        String schemaName = "";
        if (user.getTenantId() != null) {
            Optional<Tenant> tenant = tenantJpaRepository.findByTenantId(user.getTenantId());
            schemaName = tenant.map(Tenant::getDbName).orElse("");
        }
        
        String jwtToken = jwtService.generateToken(user);
        return AuthTokenResponseDTO
                .builder()
                .token(jwtToken)
                .schemaName(schemaName)
                .userResponseDTO(userMapper.toDto(user))
                .permissions(getPermissions(user))
                .build();
    }

}
