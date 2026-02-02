package com.users.usersservice.service;

import com.users.usersservice.model.dto.UserFilterDTO;
import com.users.usersservice.model.dto.UserRequestDTO;
import com.users.usersservice.model.dto.UserResponseDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface UserService {

    List<UserResponseDTO> findAll();

    UserResponseDTO save(UserRequestDTO user);

    UserResponseDTO getById(Long id);

    UserResponseDTO update(UserRequestDTO user, Long id);

    UserResponseDTO partialUpdate(UserRequestDTO user, Long id);

    void delete(Long id);

    UserResponseDTO findByEmail(String email);

    List<UserResponseDTO> getUserByActiveName(String name);

    Page<UserResponseDTO> pagination(Pageable pageable);

    Page<UserResponseDTO> getAllUsersSpecifications(UserFilterDTO filter, Pageable pageable);

}
