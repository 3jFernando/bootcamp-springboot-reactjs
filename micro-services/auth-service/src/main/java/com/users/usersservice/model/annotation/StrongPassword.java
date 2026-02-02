package com.users.usersservice.model.annotation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Constraint(validatedBy = StrongPasswordValidator.class)
@Target(ElementType.FIELD) // Tipo de campo a valridar
@Retention(RetentionPolicy.RUNTIME) // Ejecutar en tiempo de ejucion
public @interface StrongPassword {

    String message() default "El password no cumple las condiciones";

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};

}
