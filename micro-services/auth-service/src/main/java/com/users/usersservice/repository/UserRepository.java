package com.users.usersservice.repository;

import com.users.usersservice.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

/*
JpaRepository<User, Long>
User -> modelo
Long -> tipo de dato de la primary key

JpaSpecificationExecutor<User> -> capacidad de recibir como parametro especification (JPA) armar
dinamicamente las consultas (armar dinamicament filtros (query))
 */
public interface UserRepository extends JpaRepository<User, Long>, JpaSpecificationExecutor<User> {

    @Query(name = "User.queryUserRole", nativeQuery = true)

    // forma de parametros por posicion: SELECT * FROM users WHERE role = ?1 ->
    // String role
    // forma de parametros por name: SELECT * FROM users WHERE role = :name ->
    // @Param("role") String role

    User getUserByRole(@Param("role") String role);

    Optional<User> findByEmail(String email);

    List<User> findByNameAndStatus(String name, String status);

    // LIKE %fer% -> fernando
    List<User> findByNameContainingAndStatus(String name, String status);

    // LIKE %fEr% -> fernando
    List<User> findByNameContainingIgnoreCaseAndStatus(String name, String status);

    // LIKE %fer -> fernando
    List<User> findByNameStartingWithAndStatus(String name, String status);

    // LIKE fer% -> fernando
    List<User> findByNameEndingWithAndStatus(String name, String status);

    boolean existsByEmail(String email);

}
