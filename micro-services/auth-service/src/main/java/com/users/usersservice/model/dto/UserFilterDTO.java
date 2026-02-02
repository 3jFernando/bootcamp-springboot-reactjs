package com.users.usersservice.model.dto;

import com.users.usersservice.model.User;
import jakarta.persistence.criteria.Predicate;
import lombok.Data;
import org.springframework.data.jpa.domain.Specification;

import java.util.ArrayList;
import java.util.List;

@Data
public class UserFilterDTO {

    private String param;

    /**
     * Specification -> JPA usando lamda puedo cerar una query
     */
    public Specification<User> toSpecification() {
        return (userEntity, query, criteriaBuilder) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (param != null && !param.isBlank()) {
                predicates.add(criteriaBuilder.or(
                        criteriaBuilder.like(criteriaBuilder.lower(userEntity.get("name")),
                                "%" + param.toLowerCase() + "%"),
                        criteriaBuilder.like(criteriaBuilder.lower(userEntity.get("email")),
                                "%" + param.toLowerCase() + "%"),
                        criteriaBuilder.like(criteriaBuilder.lower(userEntity.get("role")),
                                "%" + param.toLowerCase() + "%")));
            }

            // .toArray(new Predicate[0])
            return criteriaBuilder.and(predicates.toArray(new Predicate[0]));
        };
    }

}
