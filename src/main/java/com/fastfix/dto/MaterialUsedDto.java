package com.fastfix.dto;


import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
public class MaterialUsedDto {

    @NotBlank
    @DecimalMin("1")
    private BigDecimal amountUsed;
    @NotBlank
    @Size(min = 20,max = 1000)
    private String technicianNote;
    @NotNull
    private LocalDateTime completedAt;
    @NotNull
    private UserDto completedBy;
    @NotNull
    private DeviceIntakeDto deviceIntakeDto;
    @NotNull
    private MaterialsDto materialsDto;


    public MaterialUsedDto() {
    }

    public MaterialUsedDto( BigDecimal amountUsed,
                           String technicianNote, LocalDateTime completedAt, UserDto completedBy, DeviceIntakeDto deviceIntakeDto, MaterialsDto materialsDto) {
        this.amountUsed = amountUsed;
        this.technicianNote = technicianNote;
        this.completedAt = completedAt;
        this.completedBy = completedBy;
        this.deviceIntakeDto = deviceIntakeDto;
        this.materialsDto = materialsDto;
    }
}
