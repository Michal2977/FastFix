package com.fastfix.entity;

import com.fastfix.enums.MaterialUnit;
import jakarta.persistence.*;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@Entity
@Table(name = "material_used")
public class MaterialUsed {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "amount_used",nullable = false)
    @DecimalMin("1")
    private BigDecimal amountUsed;

    @Column(name = "technician_note",nullable = false ,columnDefinition = "TEXT")
    @Size(min = 20 ,max = 1000)
    private String technicianNote;

    @Column(name = "completed_at",nullable = false)
    private LocalDateTime completedAt;

    @ManyToOne
    @JoinColumn(name = "completed_by",nullable = false)
    private User completedBy;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "device_intake_id",nullable = false)
    private DeviceIntake deviceIntake;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "materials_id",nullable = false)
    private  Materials materials;

    public MaterialUsed() {
    }

    public MaterialUsed(BigDecimal amountUsed, String technicianNote,
                        LocalDateTime completedAt, User completedBy, DeviceIntake deviceIntake, Materials materials) {
        this.amountUsed = amountUsed;
        this.technicianNote = technicianNote;
        this.completedAt = completedAt;
        this.completedBy = completedBy;
        this.deviceIntake = deviceIntake;
        this.materials = materials;
    }
}
