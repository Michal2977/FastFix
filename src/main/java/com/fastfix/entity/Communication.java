package com.fastfix.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@Entity
@Table(name = "communication")
public class Communication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "create_at",nullable = false)
    private LocalDateTime createAt;

    @Column(name = "message",columnDefinition = "TEXT",nullable = false)
    @Size(min = 1,max = 1000)
    private String message;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sender_id",nullable = false)
    private User sender;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "recipient_id",nullable = false)
    private User recipient;



    public Communication() {
    }

    public Communication(LocalDateTime createAt, String message, User sender, User recipient) {
        this.createAt = createAt;
        this.message = message;
        this.sender = sender;
        this.recipient = recipient;
    }
}
