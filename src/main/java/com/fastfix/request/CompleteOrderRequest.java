package com.fastfix.request;

import com.fastfix.dto.MaterialUsedDto;
import lombok.Getter;

import java.util.List;

@Getter
public class CompleteOrderRequest {




    List<MaterialUsedDto> materialUsedDto;


    public CompleteOrderRequest() {
    }
}
