package com.fastfix.service.Impl;

import com.fastfix.dto.CustomerDto;
import com.fastfix.dto.UserDto;
import com.fastfix.entity.Customer;
import com.fastfix.entity.User;
import com.fastfix.exception.NotFoundException;
import com.fastfix.mapper.UserMapper;
import com.fastfix.repository.CustomerRepository;
import com.fastfix.repository.UserRepository;
import com.fastfix.service.EmployeeService;
import org.jspecify.annotations.Nullable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    private final UserRepository userRepository;

    public EmployeeServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }


    @Override
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public Page<UserDto> findAllEmployees(Pageable pageable,String search){
        if (search == null || search.isBlank()){
            Page<User> employees = userRepository.findAll(pageable);
            return employees.map(UserMapper :: userDto);
        }
        Page<User> employees = userRepository.searchAllEmployees(search,pageable);
        return employees.map(UserMapper :: userDto);
    }

    @Override
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public long countAllAdmins() {
        return userRepository.countsByRoleAdmin();
    }

    @Override
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public long countAllManagers(){
        return userRepository.countsByRoleManager();
    }

    @Override
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public long countAllTechnician(){
        return userRepository.countByRoleTechnician();
    }
    @Override
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public long countAllReceptionist(){
        return userRepository.countByRoleReceptionist();
    }
    @Override
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public long countAllEmployees(){
        return userRepository.countsAllEmployees();
    }


    @Override
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public UserDto getUserDetails(Long id){
        Optional<User> user = userRepository.findById(id);

        if (user.isEmpty()){
            throw new NotFoundException("User not found");
        }
        return UserMapper.userDto(user.get());
    }
}
