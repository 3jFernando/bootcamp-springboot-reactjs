package com.microservices.soluquim_core.controller;

import java.util.List;
import java.util.Locale;
import java.util.UUID;

import org.springframework.context.MessageSource;
import org.springframework.context.i18n.LocaleContextHolder;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.microservices.soluquim_core.model.dto.CreateTenantRequestDTO;
import com.microservices.soluquim_core.model.dto.ResponseDTO;
import com.microservices.soluquim_core.model.dto.TenantResponseDTO;
import com.microservices.soluquim_core.model.dto.UpdateTenantRequestDTO;
import com.microservices.soluquim_core.service.TenantService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/tenants")
@RequiredArgsConstructor
public class TenantController {

    private final TenantService tenantService;
    private final MessageSource messageSource;

    @PostMapping
    public ResponseEntity<ResponseDTO> createTenant(@RequestBody CreateTenantRequestDTO createTenantRequestDTO) {        
        TenantResponseDTO tenant = tenantService.createTenant(createTenantRequestDTO.getTenantName());
        ResponseDTO responseDTO = ResponseDTO.builder()
            .message(messageSource.getMessage("tenants.message.create.success", null, LocaleContextHolder.getLocale()))
            .data(tenant)
            .build();
        return ResponseEntity.status(HttpStatus.CREATED).body(responseDTO);
    }

    @GetMapping
    public ResponseEntity<ResponseDTO> getAllTenants() {
        List<TenantResponseDTO> tenants = tenantService.getAllTenants();
        ResponseDTO responseDTO = ResponseDTO.builder()
            .message(messageSource.getMessage("tenants.message.loadAll.success", null, LocaleContextHolder.getLocale()))
            .data(tenants)
            .build();
        return ResponseEntity.ok(responseDTO);
    }

    @GetMapping("/{tenantId}")
    public ResponseEntity<ResponseDTO> getTenantById(@PathVariable UUID tenantId) {
        TenantResponseDTO tenant = tenantService.findByTenantId(tenantId);
        ResponseDTO responseDTO = ResponseDTO.builder()
            .message(messageSource.getMessage("tenants.message.load.success", null, LocaleContextHolder.getLocale()))
            .data(tenant)
            .build();
        return ResponseEntity.ok(responseDTO);
    }

    @PatchMapping("/{tenantId}")
    public ResponseEntity<ResponseDTO> updateTenant(@PathVariable UUID tenantId, @RequestBody UpdateTenantRequestDTO updateTenantRequestDTO) {
        TenantResponseDTO tenantResponseDTO = tenantService.updateTenant(tenantId, updateTenantRequestDTO);
        ResponseDTO responseDTO = ResponseDTO.builder()
            .message(messageSource.getMessage("tenants.message.update.success", null, LocaleContextHolder.getLocale()))
            .data(tenantResponseDTO)
            .build();
        return ResponseEntity.status(HttpStatus.OK).body(responseDTO);
    }

}
 