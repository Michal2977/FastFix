package com.fastfix.service;

import com.fastfix.dto.UserDto;
import com.fastfix.request.ChangeEmployeeDataRequest;
import com.fastfix.request.FireEmployeeRequest;
import jakarta.mail.MessagingException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

public interface EmployeeService {
    Page<UserDto> findAllEmployees(Pageable pageable,String search);
    long countAllAdmins();
    long countAllManagers();
    long countAllTechnician();
    long countAllReceptionist();
    long countAllEmployees();
    UserDto getUserDetails(Long id);
    UserDto changeEmployeeData(Long id, ChangeEmployeeDataRequest request, String siteUrl
            , MultipartFile file) throws MessagingException, IOException;
    UserDto fireEmployee(Long id, FireEmployeeRequest request);
    Long countAllTerminatedEmployees();
    Page<UserDto> findAllTerminatedEmployees(Pageable pageable, String search);
    UserDto recoverEmployee(Long id);
}
