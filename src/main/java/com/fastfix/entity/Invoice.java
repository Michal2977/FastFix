package com.fastfix.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@Entity
@Table(name = "invoice")
public class Invoice {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "create_at")
    private LocalDateTime createAt;

    @Column(name = "summary_price_gross",nullable = false)
    private BigDecimal summaryPriceGross;

    @Column(name = "summary_price_net",nullable = false)
    private BigDecimal summaryPriceNet;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "device_intake_id")
    private DeviceIntake deviceIntake;

    @OneToMany(fetch = FetchType.LAZY,mappedBy = "invoice",cascade = CascadeType.PERSIST)
    private List<MaterialUsed> materialUsed = new ArrayList<>();

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "completed_by")
    private User completedBy;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id")
    private Customer customer;

    @Lob
    @Column(columnDefinition = "MEDIUMBLOB")
    private byte[] invoicePdf;

    public Invoice() {
    }

    public Invoice(LocalDateTime createAt, BigDecimal summaryPriceGross,
                   BigDecimal summaryPriceNet, DeviceIntake deviceIntake, List<MaterialUsed> materialUsed, User completedBy, Customer customer,
                   byte[]invoicePdf) {
        this.createAt = createAt;
        this.summaryPriceGross = summaryPriceGross;
        this.summaryPriceNet = summaryPriceNet;
        this.deviceIntake = deviceIntake;
        this.materialUsed = materialUsed;
        this.completedBy = completedBy;
        this.customer = customer;
        this.invoicePdf = invoicePdf;
    }
}
