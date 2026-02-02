package com.users.usersservice.service.impl;

import com.users.usersservice.model.Role;
import com.users.usersservice.model.User;
import com.users.usersservice.model.dto.UserFilterDTO;
import com.users.usersservice.model.dto.UserRequestDTO;
import com.users.usersservice.model.dto.UserResponseDTO;
import com.users.usersservice.model.exception.UserNotFoundException;
import com.users.usersservice.model.mapper.UserMapper;
import com.users.usersservice.repository.UserRepository;
import com.users.usersservice.service.UserService;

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
    @Transactional(readOnly = true)
    public List<UserResponseDTO> findAll() {
        return userRepository.findAll().stream().map(userMapper::toDto).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = false, propagation = Propagation.REQUIRED)
    public UserResponseDTO save(UserRequestDTO userRequestDTO) {
        String email = userRequestDTO.getEmail();
        if (userRepository.findByEmail(email).isPresent()) {
            log.info("El email ya esta en uso {}", email);
            throw new DataIntegrityViolationException("El email ya esta en uso");
        }

        userRequestDTO.setPassword(passwordEncoder.encode(userRequestDTO.getPassword()));

        User userSave = userMapper.toEntity(userRequestDTO);
        return userMapper.toDto(userRepository.save(userSave));
    }

    @Override
    @Transactional(readOnly = true)
    public UserResponseDTO getById(Long id) {
        User user = userRepository.findById(id).orElseThrow(() -> new UserNotFoundException());
        return userMapper.toDto(user);
    }

    @Override
    @Transactional
    public UserResponseDTO update(UserRequestDTO userRequestDTO, Long id) {
        User user = userRepository.findById(id).orElseThrow(() -> new UserNotFoundException());

        user.setName(userRequestDTO.getName());
        user.setEmail(userRequestDTO.getEmail());
        user.setAvatar(userRequestDTO.getAvatar());

        return userMapper.toDto(userRepository.save(user));
    }

    @Override
    @Transactional
    public UserResponseDTO partialUpdate(UserRequestDTO userRequestDTO, Long id) {
        User user = userRepository.findById(id).orElseThrow(() -> new UserNotFoundException());

        if (userRequestDTO.getName() != null) {
            user.setName(userRequestDTO.getName());
        }
        if (userRequestDTO.getEmail() != null) {
            user.setEmail(userRequestDTO.getEmail());
        }
        if (userRequestDTO.getRole() != null) {
            user.setRole(userRequestDTO.getRole());
        }
        if (userRequestDTO.getAvatar() != null) {
            user.setAvatar(userRequestDTO.getAvatar());
        }
        if (userRequestDTO.getStatus() != null) {
            user.setStatus(userRequestDTO.getStatus());
        }

        return userMapper.toDto(userRepository.save(user));
    }

    @Override
    @Transactional(propagation = Propagation.REQUIRED)
    public void delete(Long id) {
        User user = userRepository.findById(id).orElseThrow(() -> new UserNotFoundException());
        userRepository.deleteById(user.getId());
    }

    @Override
    @Transactional(readOnly = true)
    public UserResponseDTO findByEmail(String email) {
        User user = userRepository.findByEmail(email).orElseThrow(() -> new UserNotFoundException());
        return userMapper.toDto(user);
    }

    @Override
    public List<UserResponseDTO> getUserByActiveName(String name) {
        List<User> users = userRepository.findByNameAndStatus(name, "1");
        return users.stream().map(userMapper::toDto).toList();
    }

    @Override
    public Page<UserResponseDTO> pagination(Pageable pageable) {
        Page<User> pageUser = userRepository.findAll(pageable);
        return pageUser.map(userMapper::toDto);
    }

    @Override
    public Page<UserResponseDTO> getAllUsersSpecifications(UserFilterDTO filter, Pageable pageable) {
        Page<User> pageUserSpecification = userRepository.findAll(filter.toSpecification(), pageable);
        return pageUserSpecification.map(userMapper::toDto);
    }
}
