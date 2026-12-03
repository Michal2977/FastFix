package com.fastfix.request;

import jakarta.annotation.Nullable;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;

@Getter
public class ChangeEmployeeDataRequest {


    @NotBlank
    @Size(min = 2,max = 50)
    private String firstName;
    @Size(max = 50)
    private String lastName;


    @Size(min = 8, max = 72)
    private String password;

    @NotBlank
    @Size(max = 254)
    private String email;

    private String picture;
}
