package com.fastfix.repository;

import com.fastfix.dto.UserDto;
import com.fastfix.entity.DeviceIntake;
import com.fastfix.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UserRepository  extends JpaRepository<User,Long> {

    @Query("SELECT u FROM User u WHERE u.email = ?1")
    User findByEmail(@Param("email")String email);

    @Query("SELECT u From User u WHERE u.alternativeEmail = ?1")
    User findByAlternativeEmail(String alternativeEmail);

    long countByRole_Role(String role);

    @Query("Select u From User u Where u.verificationCode = ?1")
    User findByVerificationCode(@Param("code")String code);

    @Query("SELECT u FROM User u WHERE u.verificationToken = ?1")
    User findByVerificationToken(@Param("token") String token);

    boolean existsByEmail(String email);

    @Query("SELECT DISTINCT u FROM User u LEFT JOIN  u.role r WHERE u.fired = false AND" +
            "(LOWER(u.firstName) LIKE LOWER(CONCAT('%',:search ,'%')) OR " +
            "LOWER(u.lastName) LIKE LOWER(CONCAT('%', :search, '%'))" +
            "OR LOWER(u.email) LIKE LOWER(CONCAT('%', :search, '%'))" +
            "OR LOWER(r.role) LIKE LOWER(CONCAT('%', :search, '%'))" +
            "OR LOWER(CAST(u.id AS string)) LIKE LOWER(CONCAT('%', :search , '%')))")
      Page<User> searchAllEmployees(@Param("search")String search, Pageable pageable);

    @Query("SELECT u FROM User u WHERE u.fired = false")
    Page<User> findAllEmployees(Pageable pageable);

    @Query("SELECT COUNT(u) FROM User u WHERE u.fired = false ")
    long countsAllEmployees();

    @Query("SELECT COUNT(DISTINCT u) FROM User u JOIN  u.role r WHERE u.fired = false AND (r.role = 'ADMIN')")
    long countsByRoleAdmin();

    @Query("SELECT COUNT(DISTINCT u) FROM User u JOIN u.role r WHERE u.fired = false AND (r.role = 'MANAGER')")
    long countsByRoleManager();

    @Query("SELECT COUNT (DISTINCT u) FROM User u JOIN u.role r WHERE u.fired = false AND (r.role = 'TECHNICIAN')")
    long countByRoleTechnician();

    @Query("SELECT COUNT (DISTINCT u) FROM User u JOIN u.role r WHERE u.fired = false AND (r.role = 'RECEPTIONIST')")
    long countByRoleReceptionist();


    @Query("SELECT u FROM User u WHERE u.fired = true")
    Page<User> findAllTerminatedEmployees(Pageable pageable);

    @Query("SELECT DISTINCT u FROM User u  LEFT JOIN u.role r WHERE u.fired = true  AND(LOWER(u.firstName) LIKE " +
            "LOWER(CONCAT('%' , :search, '%'))OR LOWER(u.lastName) LIKE LOWER(CONCAT('%',:search,'%'))OR " +
            "LOWER (u.email) LIKE LOWER (CONCAT('%', :search,'%'))OR " +
            "LOWER (r.role) LIKE LOWER(CONCAT('%',:search,'%'))" +
            "OR LOWER(CAST(u.id AS string))LIKE LOWER(CONCAT('%',:search,'%')))")
    Page<User> searchAllTerminatedEmployees(Pageable pageable,@Param("search") String search);

    @Query("SELECT COUNT(u) FROM User u WHERE u.fired = true")
    long countAllFiredEmployees();

    @Query("SELECT u FROM User u WHERE u.fired = false ")
    List<User> findAllUsers();



}
