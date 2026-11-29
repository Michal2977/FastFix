package com.fastfix.dto;

import com.fastfix.entity.DeviceIntake;
import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class DeviceDto {

    private Long id;

    @Size(max = 50)
    private String deviceType;

    @Size(max = 50)
    private String model;

    @Size(max = 50)
    private String serialNumber;

    @Size(max = 50)
    private String manuFacture;

    @Min(1)
    private int amount;

    private Long deviceIntakeId;

    @NotBlank
    @Size(min = 20, max = 1000)
    private String problemDescription;

    @NotBlank
    @Size(min = 10, max = 150)
    private String deviceCondition;

    @Size(max = 200)
    private String accessories;


    public DeviceDto() {
    }

    public DeviceDto(Long id, String deviceType, String model, String serialNumber, String manuFacture,
                     int amount, Long deviceIntakeId, String problemDescription, String deviceCondition,
                     String accessories) {
        this.id = id;
        this.deviceType = deviceType;
        this.model = model;
        this.serialNumber = serialNumber;
        this.manuFacture = manuFacture;
        this.amount = amount;
        this.deviceIntakeId = deviceIntakeId;
        this.problemDescription = problemDescription;
        this.deviceCondition = deviceCondition;
        this.accessories = accessories;
    }
}

