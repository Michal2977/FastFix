package com.fastfix.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.DecimalMin;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@Entity
@Table(name = "delivery")
public class Delivery {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "amount",nullable = false)
    @DecimalMin("1")
    private BigDecimal amount;

    @Column(name = "delivered_at",nullable = false)
    private LocalDateTime deliveredAt;

    @OneToMany(mappedBy = "delivery")
    private List<Materials> materials = new ArrayList<>();


    public Delivery() {
    }

    public Delivery(BigDecimal amount, LocalDateTime deliveredAt, List<Materials> materials) {
        this.amount = amount;
        this.deliveredAt = deliveredAt;
        this.materials = materials;
    }
}
