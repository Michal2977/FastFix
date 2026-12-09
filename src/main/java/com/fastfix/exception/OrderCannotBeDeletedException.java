package com.fastfix.exception;

public class OrderCannotBeDeletedException extends RuntimeException {
    public OrderCannotBeDeletedException(String message) {
        super(message);
    }
}
