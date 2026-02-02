package com.microservices.soluquim_core.service;

import com.microservices.soluquim_core.model.dto.UserRequestDTO;
import com.microservices.soluquim_core.model.dto.UserResponseDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface UserService {

    UserResponseDTO save(UserRequestDTO user);

}
