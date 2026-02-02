package com.users.usersservice.model.mapper;

import com.users.usersservice.model.User;
import com.users.usersservice.model.dto.UserRequestDTO;
import com.users.usersservice.model.dto.UserResponseDTO;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface UserMapper {

    User toEntity(UserRequestDTO userRequestDTO);

    UserResponseDTO toDto(User user);

}
