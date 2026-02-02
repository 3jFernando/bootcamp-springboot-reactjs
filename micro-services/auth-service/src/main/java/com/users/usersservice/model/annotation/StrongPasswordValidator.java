package com.users.usersservice.model.annotation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class StrongPasswordValidator implements ConstraintValidator<StrongPassword, String> {

    @Override
    public boolean isValid(String s, ConstraintValidatorContext constraintValidatorContext) {
        if (s == null || s.isEmpty()) {
            return false;
        }
        return s.length() >= 8;
        /**
         * &&
         *                 s.matches(",*[A-Z].*") && // una mayuscula
         *                 s.matches(".*[0-9]"); // almenos un numero
         */
    }

}
