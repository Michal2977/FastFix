package com.fastfix.service.Impl;

import com.fastfix.dto.CommunicationDto;
import com.fastfix.dto.UserDto;
import com.fastfix.entity.Communication;
import com.fastfix.entity.Materials;
import com.fastfix.entity.User;
import com.fastfix.exception.NotFoundException;
import com.fastfix.mapper.CommunicationMapper;
import com.fastfix.mapper.UserMapper;
import com.fastfix.repository.CommunicationRepository;
import com.fastfix.repository.UserRepository;
import com.fastfix.request.SendMessageRequest;
import com.fastfix.service.CommunicationService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class CommunicationServiceImpl implements CommunicationService {

    private final CommunicationRepository communicationRepository;
    private final AuthServiceImpl authService;
    private final UserRepository userRepository;

    public CommunicationServiceImpl(CommunicationRepository communicationRepository, AuthServiceImpl authService, UserRepository userRepository) {
        this.communicationRepository = communicationRepository;
        this.authService = authService;
        this.userRepository = userRepository;
    }



    @PreAuthorize("hasAnyRole('ADMIN','MANAGER' ,'TECHNICIAN','RECEPTIONIST')")
    @Override
    public CommunicationDto sendMessage(String email,Long id, SendMessageRequest request){

        User sender = authService.findByEmail(email);
        User recipient =  userRepository.findById(id).orElseThrow(() ->
                new NotFoundException("Could not find Any User with this number"));

        Communication communication = new Communication();
        communication.setCreateAt(LocalDateTime.now());
        communication.setMessage(request.getMessage());
        communication.setSender(sender);
        communication.setRecipient(recipient);

        communicationRepository.save(communication);
        return CommunicationMapper.communicationDto(communication);


    }

   @PreAuthorize("hasAnyRole('ADMIN','MANAGER' ,'TECHNICIAN','RECEPTIONIST')")
   @Override
   public List<CommunicationDto> getConversation(Long contactId,String email){

        User user =authService.findByEmail(email);

        List<Communication >communication = communicationRepository.findConversation(user.getId(),contactId);

        return communication.stream().map(CommunicationMapper :: communicationDto).toList();
   }

   @PreAuthorize("hasAnyRole('ADMIN','MANAGER' ,'TECHNICIAN','RECEPTIONIST')")
   @Override
   public UserDto findRecipientEmployee(Long id){
        User user = userRepository.getReferenceById(id);
        return UserMapper.userDto(user);
   }
}
