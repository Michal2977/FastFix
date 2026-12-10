package com.fastfix.entity;


import com.fastfix.enums.DeviceStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;


@Getter
@Setter
@Entity
@Table(name = "device_intake")
public class DeviceIntake {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "create_at")
    private LocalDateTime createAt;

    @Column(name = "device_status")
    @Enumerated(EnumType.STRING)
    private DeviceStatus deviceStatus;

    @Column(name = "deleted", nullable = false)
    private boolean deleted = false;

    @OneToMany(mappedBy = "deviceIntake",cascade = {CascadeType.PERSIST,CascadeType.REMOVE})
    private List<Device> device = new ArrayList<>();

    @ManyToOne(fetch = FetchType.LAZY,cascade = CascadeType.PERSIST)
    @JoinColumn(name = "customer_id")
    private Customer customer;

    @ManyToOne(fetch = FetchType.LAZY )
    @JoinColumn(name = "user_id")
    private User user;


    public DeviceIntake() {
    }

    public DeviceIntake(LocalDateTime createAt, DeviceStatus deviceStatus, boolean deleted, List<Device> device, Customer customer, User user) {
        this.createAt = createAt;
        this.deviceStatus = deviceStatus;
        this.deleted = deleted;
        this.device = device;
        this.customer = customer;
        this.user = user;
    }
}
