package com.microservices.soluquim_core.model.mapper;

import com.microservices.soluquim_core.model.User;
import com.microservices.soluquim_core.model.dto.UserRequestDTO;
import com.microservices.soluquim_core.model.dto.UserResponseDTO;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface UserMapper {

    User toEntity(UserRequestDTO userRequestDTO);

    UserResponseDTO toDto(User user);

}
