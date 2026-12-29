package com.fastfix.controller;

import com.fastfix.Util.Utility;
import com.fastfix.exception.NotFoundException;
import com.fastfix.request.CompleteOrderRequest;
import com.fastfix.request.RegisterAnOrderRequest;
import com.fastfix.response.ApiResponse;
import com.fastfix.service.Impl.DeviceIntakeImpl;
import jakarta.mail.MessagingException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class DeviceIntakeController {

    private final DeviceIntakeImpl deviceIntake;

    public DeviceIntakeController(DeviceIntakeImpl deviceIntake) {
        this.deviceIntake = deviceIntake;
    }

    @PostMapping("/create-order")
    public ResponseEntity<?> createAnOrder(Authentication authentication,@Valid @RequestBody RegisterAnOrderRequest request,
                                           HttpServletRequest requests){
        try {
            String siteUrl = Utility.servletRequest(requests);
            deviceIntake.registerAnOrder(authentication.getName(),request,siteUrl);
            return ResponseEntity.ok().body(new ApiResponse("The order has been accepted"));
        }catch (Exception e){
            e.printStackTrace();
            return ResponseEntity.internalServerError().body(new ApiResponse("Something Went Wrong Try again Later"));
        }
    }

    @GetMapping("/order/{id}")
    public ResponseEntity<?> GetOrderDetailsById(@PathVariable("id")Long id){
        try {
            return ResponseEntity.ok().body(deviceIntake.orderDetailsById(id));
        }catch (NotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(new ApiResponse(e.getMessage()));
        }
    }

    @GetMapping("/all-orders")
    public ResponseEntity<?> findAllIntakeOrders(@PageableDefault(size = 10)Pageable pageable,
                                                 @RequestParam(value = "search",required = false)String search){
        return ResponseEntity.ok().body(deviceIntake.findAllIntakeOrders(pageable,search));
    }

    @GetMapping("/accepted-orders")
    public ResponseEntity<?> findAllAcceptedOrders(@PageableDefault(size = 10)Pageable pageable
    ,@RequestParam(value = "search" ,required = false) String search){
     return ResponseEntity.ok().body(deviceIntake.findAllAcceptedOrders(pageable,search));
    }
    @GetMapping("/in-progress-orders")
    public ResponseEntity<?> findAllInProgressOrders(@PageableDefault(size = 10)Pageable pageable,
                                                     @RequestParam(value = "search",required = false)String search){
        return ResponseEntity.ok().body(deviceIntake.findAllInProgressOrders(pageable,search));
    }
    @GetMapping("/completed-orders")
    public ResponseEntity<?> findAllCompletedOrders(@PageableDefault(size = 10)Pageable pageable,
                                                    @RequestParam(value = "search",required = false)String search){
        return ResponseEntity.ok().body(deviceIntake.findAllCompletedOrders(pageable,search));
    }

    @GetMapping("/count-accepted")
    public ResponseEntity<Long> countAllAcceptedOrders(){
        return ResponseEntity.ok().body(deviceIntake.countAllAcceptedOrders());
    }
    @GetMapping("/count-in-progress")
    public ResponseEntity<Long> countAllInProgressOrders(){
        return ResponseEntity.ok().body(deviceIntake.countAllInProgressOrders());
    }
    @GetMapping("/count-completed")
    public ResponseEntity<Long> countAllCompletedOrders(){
        return ResponseEntity.ok().body(deviceIntake.countAllCompletedOrders());
    }
    @GetMapping("/count-all")
    public ResponseEntity<Long> countAllOrders(){
        return ResponseEntity.ok().body(deviceIntake.countAllOrders());
    }


    @PutMapping("/start-order/{id}")
    public ResponseEntity<?> startOrder(@PathVariable("id")Long id,Authentication authentication){
        try {
            ResponseEntity.ok().body(deviceIntake.startOrder(id,authentication.getName()));
            return ResponseEntity.ok().body(new ApiResponse("The order has now entered the processing stage"));
        }catch (Exception e){
            return ResponseEntity.internalServerError().body(new ApiResponse("Something Went Wrong Try again Later"));
        }
    }

    @PutMapping("/complete-order/{id}")
    public ResponseEntity<?> completeOrder(@PathVariable("id")Long id, Authentication authentication
    , @Valid @RequestPart("request")CompleteOrderRequest request) throws Exception {
            deviceIntake.completeOrder(id,authentication.getName(),request);
            return ResponseEntity.ok().body(new ApiResponse("Order Successfully Completed – FastFix"));

    }

    @DeleteMapping("/soft-delete/order/{id}")
    public ResponseEntity<?> softDelete(@PathVariable("id")Long id){
        deviceIntake.softDeleteDeviceIntake(id);
        return ResponseEntity.ok().body(new ApiResponse("Order has been Deleted"));
    }

    @GetMapping("/soft-deleted")
    public ResponseEntity<?> findAllSoftDeletedOrders(@PageableDefault(size = 10)Pageable pageable,
                                                      @RequestParam(value = "search",required = false)String search){
        return ResponseEntity.ok().body(deviceIntake.findAllSoftDeletedOrders(pageable,search));

    }
    @PutMapping("/recover-order/{id}")
    public ResponseEntity<?> recoverOrder(@PathVariable("id")Long id){
        deviceIntake.recoverOrder(id);
        return ResponseEntity.ok().body(new ApiResponse("The order has been restored."));
    }

    @GetMapping("/count-soft-deleted")
    public ResponseEntity<Long> countAllSoftDeletedOrders(){
        return ResponseEntity.ok().body(deviceIntake.countAllSoftDeletedOrders());
    }

    @DeleteMapping("/hard-delete/{id}")
    public ResponseEntity<?> hardDeleteDeviceIntake(@PathVariable("id")Long id){
        deviceIntake.hardDelete(id);
        return ResponseEntity.ok().body(new ApiResponse("The order has been permanently removed from the system."));
    }

    @PutMapping("/reopen-order/{id}")
    public ResponseEntity<?> returnOrderToAccepted(@PathVariable("id")Long id){
       deviceIntake.returnOrderToAccepted(id);
       return ResponseEntity.ok().body(new ApiResponse("Current Order has been back to Accepted"));
    }

    @PutMapping("/close-order/{id}")
    public ResponseEntity<?> closeOrderByEmployee(@PathVariable("id")Long id,Authentication authentication) throws MessagingException {
        deviceIntake.closeOrder(id,authentication.getName());
        return ResponseEntity.ok().body(new ApiResponse("The order has been successfully closed"));
    }

    @GetMapping("/count-closed")
    public ResponseEntity<?> countAllClosedOrders(){
        return ResponseEntity.ok().body(deviceIntake.countAllClosedOrders());
    }

    @GetMapping("/closed-orders")
    public ResponseEntity<?> findAllClosedOrders(@PageableDefault(value = 10)Pageable pageable,
                                                 @RequestParam(value = "search",required = false)String search){
        return ResponseEntity.ok().body(deviceIntake.findAllClosedOrders(pageable,search));
    }


}
