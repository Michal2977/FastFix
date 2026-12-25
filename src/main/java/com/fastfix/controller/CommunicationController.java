package com.fastfix.controller;

import com.fastfix.dto.UserDto;
import com.fastfix.request.SendMessageRequest;
import com.fastfix.service.CommunicationService;
import com.fastfix.service.Impl.CommunicationServiceImpl;
import jakarta.validation.Valid;
import org.springframework.data.repository.query.Param;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class CommunicationController {

    private final CommunicationServiceImpl communicationService;

    public CommunicationController(CommunicationServiceImpl communicationService) {
        this.communicationService = communicationService;
    }

    @PostMapping("/send-message/{id}")
    public ResponseEntity<?> sendMessageToEmployee(Authentication authentication, @PathVariable("id")Long id,
                                                  @Valid @RequestBody SendMessageRequest request){
        return ResponseEntity.ok().body(communicationService.sendMessage(authentication.getName(),id
        ,request));
    }

    @GetMapping("/conversation/{id}")
    public ResponseEntity<?> findAllEmployees(@PathVariable("id")Long id, Authentication authentication){
        return ResponseEntity.ok().body(communicationService.getConversation(id,authentication.getName()));
    }

    @GetMapping("/recipient/{id}")
    public ResponseEntity<?> findRecipientById(@PathVariable("id")Long id){
        return ResponseEntity.ok().body(communicationService.findRecipientEmployee(id));
    }


}
