package com.fastfix.exception;

public class OrderCompletedException extends RuntimeException {
    public OrderCompletedException(String message) {
        super(message);
    }
}
