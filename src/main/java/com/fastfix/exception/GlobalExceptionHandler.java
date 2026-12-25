package com.fastfix.exception;


import com.fastfix.response.ApiResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<?> handleValidationException(MethodArgumentNotValidException e){
        return ResponseEntity.badRequest().body(new ApiResponse("the entered data is incorrect"));
    }
    @ExceptionHandler(NotFoundException.class)
    public ResponseEntity<?> handleEntityNotFoundException(NotFoundException e){
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(new ApiResponse(e.getMessage()));
    }

    @ExceptionHandler(OrderCompletedException.class)
    public ResponseEntity<?> handleOrderCompletedException(OrderCompletedException e){
        return ResponseEntity.status(HttpStatus.CONFLICT).body(new ApiResponse(e.getMessage()));
    }

    @ExceptionHandler(OrderCannotBeDeletedException.class)
    public ResponseEntity<?> handleOrderCannotBeDeletedException(OrderCannotBeDeletedException e){
        return ResponseEntity.status(HttpStatus.CONFLICT).body(new ApiResponse(e.getMessage()));
    }

    @ExceptionHandler(DeliveryAmountException.class)
    public ResponseEntity<?> handlerDeliveryAmountException(DeliveryAmountException e){
        return ResponseEntity.badRequest().body(new ApiResponse(e.getMessage()));
    }

    @ExceptionHandler(InvalidStatusException.class)
    public ResponseEntity<?> handlerInvalidStatusException(InvalidStatusException e){
        return ResponseEntity.badRequest().body(new ApiResponse(e.getMessage()));
    }

    @ExceptionHandler(EmployeeTerminatedException.class)
    public ResponseEntity<?> handlesEmployeeTerminatedException(EmployeeTerminatedException e){
        return ResponseEntity.status(HttpStatus.FORBIDDEN).body(new ApiResponse(e.getMessage()));
    }

}
