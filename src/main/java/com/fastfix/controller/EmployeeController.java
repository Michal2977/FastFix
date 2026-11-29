package com.fastfix.controller;

import com.fastfix.service.EmployeeService;
import com.fastfix.service.Impl.EmployeeServiceImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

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
}
