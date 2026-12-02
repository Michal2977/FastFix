package com.fastfix.service;

import com.fastfix.dto.UserDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface EmployeeService {
    Page<UserDto> findAllEmployees(Pageable pageable,String search);
    long countAllAdmins();
    long countAllManagers();
    long countAllTechnician();
    long countAllReceptionist();
    long countAllEmployees();
    UserDto getUserDetails(Long id);
}
