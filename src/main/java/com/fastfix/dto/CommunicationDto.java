package com.fastfix.dto;

import com.fastfix.entity.User;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class CommunicationDto {

    private Long id;
    private LocalDateTime createAt;
    private String message;
    private UserDto sender;
    private UserDto recipient;

    public CommunicationDto() {
    }

    public CommunicationDto(Long id, LocalDateTime createAt, String message, UserDto sender, UserDto recipient) {
        this.id = id;
        this.createAt = createAt;
        this.message = message;
        this.sender = sender;
        this.recipient = recipient;
    }
}
