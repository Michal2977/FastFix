package com.fastfix.request;


import jakarta.validation.constraints.Size;
import lombok.Getter;

@Getter
public class SendMessageRequest {

    @Size(min = 1,max = 1000)
    private String message;

    public SendMessageRequest() {
    }
}
