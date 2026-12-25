package com.fastfix.service;

import com.fastfix.dto.CommunicationDto;
import com.fastfix.dto.UserDto;
import com.fastfix.request.SendMessageRequest;

import java.util.List;

public interface CommunicationService {
    CommunicationDto sendMessage(String email, Long id, SendMessageRequest request);
    List<CommunicationDto> getConversation(Long contactId,String email);
    UserDto findRecipientEmployee(Long id);
}
