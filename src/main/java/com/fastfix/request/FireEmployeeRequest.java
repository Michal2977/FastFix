package com.fastfix.request;

import jakarta.validation.constraints.Size;
import lombok.Getter;

@Getter
public class FireEmployeeRequest {

   @Size(max = 100)
   private String terminationReason;

    public FireEmployeeRequest() {
    }
}
