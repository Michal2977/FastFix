package com.fastfix.service.Impl;

import com.fastfix.dto.UserDto;
import com.fastfix.entity.User;
import com.fastfix.mapper.UserMapper;
import com.fastfix.repository.UserRepository;
import com.fastfix.service.EmployeeService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    private final UserRepository userRepository;

    public EmployeeServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }


    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public Page<UserDto> findAllEmployees(Pageable pageable,String search){
        if (search == null || search.isBlank()){
            Page<User> employees = userRepository.findAll(pageable);
            return employees.map(UserMapper :: userDto);
        }
        Page<User> employees = userRepository.searchAllEmployees(search,pageable);
        return employees.map(UserMapper :: userDto);
    }
}
