package com.users.usersservice.controller;

import com.users.usersservice.model.dto.UserFilterDTO;
import com.users.usersservice.model.dto.UserRequestDTO;
import com.users.usersservice.model.dto.UserResponseDTO;
import com.users.usersservice.service.UserService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public List<UserResponseDTO> findAll() {
        return userService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserResponseDTO> getById(@PathVariable Long id) {
        UserResponseDTO userResponseDTO = userService.getById(id);
        return ResponseEntity.ok().body(userResponseDTO);
    }

    @PutMapping("/{id}")
    public ResponseEntity<UserResponseDTO> update(@RequestBody UserRequestDTO user, @PathVariable Long id) {
        UserResponseDTO userResponseDTO = userService.update(user, id);
        return ResponseEntity.ok().body(userResponseDTO);
    }

    @PatchMapping("/{id}")
    public ResponseEntity<UserResponseDTO> partialUpdate(@RequestBody UserRequestDTO user, @PathVariable Long id) {
        UserResponseDTO userResponseDTO = userService.partialUpdate(user, id);
        return ResponseEntity.ok().body(userResponseDTO);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        userService.delete(id);
        return ResponseEntity.noContent().build(); // ResponseEntity.status(HttpStatus.NO_CONTENT);
    }

    // RequestParam->  /users?email=fernando@gmail.com
    @GetMapping("/by-email")
    public ResponseEntity<UserResponseDTO> findByEmail(@RequestParam String email) {
        UserResponseDTO user = userService.findByEmail(email);
        return ResponseEntity.ok().body(user);
    }

    @GetMapping("/actives")
    public ResponseEntity<List<UserResponseDTO>> searchUserByActiveName(@RequestParam String name) {
        List<UserResponseDTO> user = userService.getUserByActiveName(name);
        return ResponseEntity.ok().body(user);
    }

    @GetMapping("/pagination")
    public ResponseEntity<Page<UserResponseDTO>> pagination(
            @PageableDefault(size = 10, sort = "name", direction = Sort.Direction.ASC) Pageable pageable
            ) {
        Page<UserResponseDTO> pageUser = userService.pagination(pageable);
        return ResponseEntity.ok().body(pageUser);
    }

    @GetMapping("/pagination-specifications")
    public ResponseEntity<Page<UserResponseDTO>> getAllUsers(
            UserFilterDTO param,
            @PageableDefault(page = 0, size = 10) Pageable pageable
    ) {
        Page<UserResponseDTO> userResponseDTOS = userService.getAllUsersSpecifications(param, pageable);
        return ResponseEntity.ok().body(userResponseDTOS);
    }

}
