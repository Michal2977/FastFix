package com.fastfix.request;

import com.fastfix.dto.DeliveryDto;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;

import java.math.BigDecimal;
import java.util.List;

@Getter
public class MaterialsDeliveryRequest {

   List<DeliveryDto> deliveryDto;

    public MaterialsDeliveryRequest() {
    }
}
