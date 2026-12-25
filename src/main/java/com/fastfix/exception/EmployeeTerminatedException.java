package com.fastfix.exception;

public class EmployeeTerminatedException extends RuntimeException {
    public EmployeeTerminatedException(String message) {
        super(message);
    }
}
