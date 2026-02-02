package com.microservices.soluquim_core.model.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Getter @Setter
public class GetProductByIdRequestDTO {

    @NotNull(message = "El identificador del producto es requerido")
    private String id;


}
