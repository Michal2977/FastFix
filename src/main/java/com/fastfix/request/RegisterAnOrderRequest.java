package com.fastfix.request;


import com.fastfix.dto.DeviceDto;
import jakarta.persistence.Column;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import lombok.Getter;

import java.util.List;

@Getter
public class RegisterAnOrderRequest {



    @Size(min = 2,max = 30)
    @NotBlank
    private String customerFirstName;
    @Size(max = 30)
    private String customerLastName;
    @Size(max = 20)
    private String customerPhoneNumber;
    @Email
    @Size(max = 100)
    private String customerEmail;
    @Size(max = 30)
    private String customerPickupPerson;

    @Valid
    @NotEmpty
    private List<DeviceDto> devices;





    public RegisterAnOrderRequest() {
    }
}
