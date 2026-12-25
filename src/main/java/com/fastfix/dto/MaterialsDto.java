package com.fastfix.dto;

import com.fastfix.enums.Currency;
import com.fastfix.enums.MaterialUnit;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
public class MaterialsDto {

    private Long id;
    private String name;
    private String description;
    private BigDecimal amount;
    private MaterialUnit materialUnit;
    private BigDecimal packageSize;
    private MaterialUnit packageUnit;
    private BigDecimal price;
    private String picture;
    private Long userDto;
    private Currency currency;
    private List<Long> deliveryId;
    private  boolean deleted;
    private String userEmail;

    public MaterialsDto() {
    }

    public MaterialsDto(Long id, String name, String description, BigDecimal amount, MaterialUnit materialUnit,
                        BigDecimal packageSize, MaterialUnit packageUnit, BigDecimal price, String picture, Long userDto
    ,Currency currency,List<Long> deliveryId,boolean deleted,String userEmail) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.amount = amount;
        this.materialUnit = materialUnit;
        this.packageSize = packageSize;
        this.packageUnit = packageUnit;
        this.price = price;
        this.picture = picture;
        this.userDto = userDto;
        this.currency = currency;
        this.deliveryId = deliveryId;
        this.deleted = deleted;
        this.userEmail = userEmail;
    }
}
