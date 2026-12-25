package com.fastfix.controller;

import com.fastfix.Util.Utility;
import com.fastfix.exception.EmailUpdateException;
import com.fastfix.exception.InvalidFileException;
import com.fastfix.exception.NotFoundException;
import com.fastfix.exception.UserUpdateConflictException;
import com.fastfix.request.ChangeEmployeeDataRequest;
import com.fastfix.request.FireEmployeeRequest;
import com.fastfix.response.ApiResponse;
import com.fastfix.service.EmployeeService;
import com.fastfix.service.Impl.EmployeeServiceImpl;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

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


    @PutMapping("/change-employee/{id}")
    public ResponseEntity<?> changeEmployeeData(@PathVariable("id")Long id, HttpServletRequest servetRequest,
                                                @Valid @RequestPart("request")ChangeEmployeeDataRequest request,
                                                @RequestPart(value = "file",required = false)MultipartFile file){
        try {
         String siteUrl = Utility.servletRequest(servetRequest);
         employeeService.changeEmployeeData(id,request,siteUrl,file);
         return ResponseEntity.ok().body(new ApiResponse("Employee Data Updated Correctly"));
        }catch (UserUpdateConflictException e){
            return ResponseEntity.badRequest().body(new ApiResponse(e.getMessage()));
        }
        catch (EmailUpdateException e){
            return ResponseEntity.ok().body(new ApiResponse(e.getMessage()));
        }
        catch (InvalidFileException e){
            return ResponseEntity.badRequest().body(new ApiResponse(e.getMessage()));
        }catch (Exception e){
            e.printStackTrace();
            return ResponseEntity.internalServerError().body(new ApiResponse("Something Went Wrong Try Again Later"));
        }
    }
    @PutMapping("/fire-employee/{id}")
    public ResponseEntity<?> fireEmployee(@PathVariable("id")Long id,@Valid @RequestBody FireEmployeeRequest request){
        employeeService.fireEmployee(id,request);
        return ResponseEntity.ok().body(new ApiResponse("Employee has been successfully terminated"));
    }

    @GetMapping("/count-fired")
    public ResponseEntity<?> countAllFiredEmployees(){
        return ResponseEntity.ok().body(employeeService.countAllTerminatedEmployees());
    }

    @GetMapping("/terminated-employees")
    public ResponseEntity<?> findAllTerminatedEmployees(@PageableDefault(value = 10)Pageable pageable,
                                                        @RequestParam(value = "search",required = false)String search){
        return ResponseEntity.ok().body(employeeService.findAllTerminatedEmployees(pageable,search));
    }

    @PutMapping("/recover-employee/{id}")
    public ResponseEntity<?> recoverEmployee(@PathVariable("id")Long id){
        employeeService.recoverEmployee(id);
        return ResponseEntity.ok().body(new ApiResponse("Employee has been successfully recovered"));
    }




}
