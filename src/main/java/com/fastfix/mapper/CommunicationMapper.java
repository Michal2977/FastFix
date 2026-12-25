package com.fastfix.mapper;

import com.fastfix.dto.CommunicationDto;
import com.fastfix.entity.Communication;

public class CommunicationMapper {

    public static CommunicationDto communicationDto(Communication communication){
        return new CommunicationDto(communication.getId(),communication.getCreateAt(),
                communication.getMessage(),
                UserMapper.userDto(communication.getSender()),
                UserMapper.userDto(communication.getRecipient()));
    }
}
