package com.fastfix.dto;

import com.fastfix.entity.Materials;
import jakarta.persistence.Column;
import jakarta.persistence.OneToMany;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;


@Getter
@Setter
public class DeliveryDto {

    private Long id;

    @DecimalMin("1")
    private BigDecimal amount;
    private LocalDateTime deliveredAt;
    private MaterialsDto materials;
    private UserDto userDto;

    public DeliveryDto() {
    }

    public DeliveryDto(Long id, BigDecimal amount, LocalDateTime deliveredAt, MaterialsDto materials, UserDto userDto) {
        this.id = id;
        this.amount = amount;
        this.deliveredAt = deliveredAt;
        this.materials = materials;
        this.userDto = userDto;
    }
}
