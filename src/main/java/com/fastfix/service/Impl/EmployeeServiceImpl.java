package com.fastfix.service.Impl;

import com.fastfix.dto.CustomerDto;
import com.fastfix.dto.UserDto;
import com.fastfix.entity.Customer;
import com.fastfix.entity.User;
import com.fastfix.exception.EmailUpdateException;
import com.fastfix.exception.InvalidFileException;
import com.fastfix.exception.NotFoundException;
import com.fastfix.exception.UserUpdateConflictException;
import com.fastfix.mapper.UserMapper;
import com.fastfix.repository.CustomerRepository;
import com.fastfix.repository.UserRepository;
import com.fastfix.request.ChangeEmployeeDataRequest;
import com.fastfix.request.FireEmployeeRequest;
import com.fastfix.service.EmployeeService;
import jakarta.mail.MessagingException;
import jakarta.transaction.Transactional;
import net.bytebuddy.utility.RandomString;
import org.jspecify.annotations.Nullable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.Random;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;
    private final EmailServiceImpl emailService;

    public EmployeeServiceImpl(UserRepository userRepository, BCryptPasswordEncoder passwordEncoder, EmailServiceImpl emailService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.emailService = emailService;
    }


    @Override
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER' ,'TECHNICIAN','RECEPTIONIST')")
    public Page<UserDto> findAllEmployees(Pageable pageable,String search){
        if (search == null || search.isBlank()){
           return userRepository.findAllEmployees(pageable).map(UserMapper :: userDto);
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

    @PreAuthorize("hasRole('ADMIN')")
    @Override
    public UserDto changeEmployeeData(Long id, ChangeEmployeeDataRequest request, String siteUrl
    , MultipartFile file) throws MessagingException, IOException {

        User user = userRepository.getReferenceById(id);

        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User admin = userRepository.findByEmail(email);

        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());



        if (!user.getEmail().equalsIgnoreCase(request.getEmail())){
            if (userRepository.existsByEmail(request.getEmail())){
                throw new UserUpdateConflictException("Email already exists");
            }
            String randomCode = RandomString.make(65);
            user.setVerificationCode(randomCode);
            user.setExpiresAt(LocalDateTime.now().plusHours(24));
            user.setAlternativeEmail(request.getEmail());
            userRepository.save(user);
            emailService.changeEmployeeEmail(siteUrl,request.getEmail(),admin,user);
            throw new EmailUpdateException("We've sent a verification email to employee email address");
        }

        if (request.getPassword() != null && !request.getPassword().isBlank()){
            user.setPassword(passwordEncoder.encode(request.getPassword()));
        }

        if (file != null && !file.isEmpty()){
            String fileName = StringUtils.cleanPath(Objects.requireNonNull(file.getOriginalFilename()));
            if (fileName.contains("..")){
                throw new InvalidFileException("Invalid file name");
            }
            String contentType = file.getContentType();
            if (contentType == null || !(contentType.equals("image/jpeg") || contentType.equals("image/png")
            || contentType.equals("image/webp"))){
                throw new InvalidFileException("Only image files are allowed");
            }

            if (file.getSize() > 8 * 1024 * 1024){
                throw new InvalidFileException("Maximum file size is 8 MB");
            }
            user.setPicture(file.getBytes());
        }

        userRepository.save(user);
        return UserMapper.userDto(user);
    }

    @Transactional
    @Override
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public UserDto fireEmployee(Long id, FireEmployeeRequest request){
        User user = userRepository.getReferenceById(id);
        user.setFired(true);
        user.setTerminationReason(request.getTerminationReason());
        return UserMapper.userDto(user);
    }

    @Override
    @Transactional
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public UserDto recoverEmployee(Long id){
        User user = userRepository.getReferenceById(id);
        user.setFired(false);
        user.setTerminationReason(null);
        return UserMapper.userDto(user);
    }

    @Override
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public Long countAllTerminatedEmployees(){
        return userRepository.countAllFiredEmployees();
    }

    @Override
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public Page<UserDto> findAllTerminatedEmployees(Pageable pageable,String search){

        if (search == null || search.isBlank()){
            return userRepository.findAllTerminatedEmployees(pageable).map(UserMapper :: userDto);
        }
        return userRepository.searchAllTerminatedEmployees(pageable,search).map(UserMapper :: userDto);
    }
}
