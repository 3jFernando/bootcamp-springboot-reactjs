package com.microservices.soluquim_core.service.implementation;

import com.microservices.soluquim_core.model.Role;
import com.microservices.soluquim_core.model.User;
import com.microservices.soluquim_core.model.dto.UserRequestDTO;
import com.microservices.soluquim_core.model.dto.UserResponseDTO;
import com.microservices.soluquim_core.model.mapper.UserMapper;
import com.microservices.soluquim_core.repository.UserRepository;
import com.microservices.soluquim_core.service.UserService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional(readOnly = false, propagation = Propagation.REQUIRED)
    public UserResponseDTO save(UserRequestDTO userRequestDTO) {
        String encodedPassword = passwordEncoder.encode(userRequestDTO.getPassword());
        userRequestDTO.setPassword(encodedPassword);

        User userSave = userMapper.toEntity(userRequestDTO);
        
        return userMapper.toDto(userRepository.save(userSave));
    }
    
}
