package com.fastfix.request;

import com.fastfix.enums.Currency;
import com.fastfix.enums.MaterialUnit;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;

import java.math.BigDecimal;

@Getter
public class UpdateMaterialRequest {

    @NotBlank
    @Size(min = 2,max = 50)
    private String name;

    @Size(max = 1000)
    private String description;

    @NotNull
    @DecimalMin("1")
    private BigDecimal amount;

    @NotNull
    private MaterialUnit packageUnit;

    @NotNull
    @DecimalMin("0.01")
    private BigDecimal packageSize;

    @NotNull
    private MaterialUnit materialUnit;

    @NotNull
    @DecimalMin("0.01")
    private BigDecimal price;

    @NotNull
    private Currency currency;

    private String picture;

    public UpdateMaterialRequest() {
    }
}
