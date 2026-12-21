package com.fastfix.service;

import com.fastfix.dto.DeviceIntakeDto;
import com.fastfix.dto.MaterialUsedDto;
import com.fastfix.request.CompleteOrderRequest;
import com.fastfix.request.RegisterAnOrderRequest;
import jakarta.mail.MessagingException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface DeviceIntakeService {
    DeviceIntakeDto registerAnOrder(String email, RegisterAnOrderRequest request,String siteUrl) throws MessagingException;
    Page<DeviceIntakeDto>  findAllIntakeOrders(Pageable pageable,String search);
    Page<DeviceIntakeDto> findAllAcceptedOrders(Pageable pageable,String search);
    Page<DeviceIntakeDto> findAllInProgressOrders(Pageable pageable,String search);
    Page<DeviceIntakeDto> findAllCompletedOrders(Pageable pageable,String search);
    long countAllAcceptedOrders();
    long countAllInProgressOrders();
    long countAllCompletedOrders();
    long countAllOrders();
    DeviceIntakeDto orderDetailsById(Long id);
    DeviceIntakeDto startOrder(Long id,String email) throws MessagingException;
    List<MaterialUsedDto> completeOrder(Long id, String email, CompleteOrderRequest request) throws Exception;
    void softDeleteDeviceIntake(Long id);
    Page<DeviceIntakeDto> findAllSoftDeletedOrders(Pageable pageable,String search);
    Long countAllSoftDeletedOrders();
    void  recoverOrder(Long id);
    void hardDelete(Long id);
    void returnOrderToAccepted(Long id);
    void closeOrder(Long id,String email) throws MessagingException;
    Page<DeviceIntakeDto> findAllClosedOrders(Pageable pageable,String search);
    long countAllClosedOrders();

}
