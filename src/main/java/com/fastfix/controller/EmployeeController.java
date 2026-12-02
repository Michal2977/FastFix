package com.fastfix.controller;

import com.fastfix.exception.NotFoundException;
import com.fastfix.response.ApiResponse;
import com.fastfix.service.EmployeeService;
import com.fastfix.service.Impl.EmployeeServiceImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class EmployeeController {

    private final EmployeeServiceImpl employeeService;

    public EmployeeController(EmployeeServiceImpl employeeService) {
        this.employeeService = employeeService;
    }


    @GetMapping("/all-employees")
    public ResponseEntity<?> findAllEmployees(@PageableDefault(value = 10)Pageable pageable
    , @RequestParam("search")String search){
        return ResponseEntity.ok().body(employeeService.findAllEmployees(pageable,search));
    }


    @GetMapping("/count-admins")
    public ResponseEntity<?> countAllAdmins(){
        return ResponseEntity.ok().body(employeeService.countAllAdmins());
    }
    @GetMapping("/counts-receptionist")
    public ResponseEntity<?> countAllReceptionist(){
        return ResponseEntity.ok().body(employeeService.countAllReceptionist());
    }
    @GetMapping("/counts-managers")
    public ResponseEntity<?> countAllManagers(){
        return ResponseEntity.ok().body(employeeService.countAllManagers());
    }
    @GetMapping("/counts-technician")
    public ResponseEntity<?> countAllTechnicians(){
        return ResponseEntity.ok().body(employeeService.countAllTechnician());
    }

    @GetMapping("/counts-employees")
    public ResponseEntity<?> countsAllEmployees(){
        return ResponseEntity.ok().body(employeeService.countAllEmployees());
    }

    @GetMapping("/get-employee/{id}")
    public ResponseEntity<?> getUserDetailsById(@PathVariable("id")Long id){
        try {
            return ResponseEntity.ok().body(employeeService.getUserDetails(id));
        }catch (NotFoundException e){
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(new ApiResponse(e.getMessage()));
        }
    }



}
