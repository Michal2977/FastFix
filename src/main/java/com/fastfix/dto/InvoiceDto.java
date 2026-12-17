package com.fastfix.dto;


import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
public class InvoiceDto {

    private Long id;
    private LocalDateTime createAt;
    private BigDecimal summaryPriceGross;
    private BigDecimal summaryPriceNet;
    private Long deviceIntakeDto;
    private List<MaterialUsedDto> materialUsedDto;
    private String completedByFirstName;
    private String completedByLastName;
    private String customerFirstName;
    private String customerLastName;
    private String invoicePdf;

    public InvoiceDto() {
    }

    public InvoiceDto(Long id, LocalDateTime createAt, BigDecimal summaryPriceGross, BigDecimal summaryPriceNet, Long deviceIntakeDto,
                      List<MaterialUsedDto> materialUsedDto, String completedByFirstName,
                      String completedByLastName, String customerFirstName, String customerLastName,String invoicePdf) {
        this.id = id;
        this.createAt = createAt;
        this.summaryPriceGross = summaryPriceGross;
        this.summaryPriceNet = summaryPriceNet;
        this.deviceIntakeDto = deviceIntakeDto;
        this.materialUsedDto = materialUsedDto;
        this.completedByFirstName = completedByFirstName;
        this.completedByLastName = completedByLastName;
        this.customerFirstName = customerFirstName;
        this.customerLastName = customerLastName;
        this.invoicePdf = invoicePdf;
    }
}
