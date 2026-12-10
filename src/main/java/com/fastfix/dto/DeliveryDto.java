package com.fastfix.dto;

import com.fastfix.entity.Materials;
import jakarta.persistence.Column;
import jakarta.persistence.OneToMany;
import jakarta.validation.constraints.DecimalMin;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
public class DeliveryDto {

    private Long id;
    private BigDecimal amount;
    private LocalDateTime deliveredAt;
    private List<MaterialsDto> materials;

    public DeliveryDto() {
    }

    public DeliveryDto(Long id, BigDecimal amount, LocalDateTime deliveredAt, List<MaterialsDto> materials) {
        this.id = id;
        this.amount = amount;
        this.deliveredAt = deliveredAt;
        this.materials = materials;
    }
}
