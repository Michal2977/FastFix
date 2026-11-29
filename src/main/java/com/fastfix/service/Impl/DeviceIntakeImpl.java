package com.fastfix.service.Impl;

import com.fastfix.dto.DeviceDto;
import com.fastfix.dto.DeviceIntakeDto;
import com.fastfix.dto.MaterialsDto;
import com.fastfix.entity.*;
import com.fastfix.enums.DeviceStatus;
import com.fastfix.exception.NotFoundException;
import com.fastfix.mapper.DeviceIntakeMapper;
import com.fastfix.mapper.MaterialMapper;
import com.fastfix.repository.CustomerRepository;
import com.fastfix.repository.DeviceIntakeRepository;
import com.fastfix.request.RegisterAnOrderRequest;
import com.fastfix.service.DeviceIntakeService;
import jakarta.mail.MessagingException;
import jakarta.transaction.Transactional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;


@Service
public class DeviceIntakeImpl implements DeviceIntakeService {

    private final AuthServiceImpl authService;
    private final DeviceIntakeRepository deviceIntakeRepository;
    private final CustomerRepository customerRepository;
    private final EmailServiceImpl emailService;

    public DeviceIntakeImpl(AuthServiceImpl authService, DeviceIntakeRepository deviceIntakeRepository, CustomerRepository customerRepository, EmailServiceImpl emailService) {
        this.authService = authService;
        this.deviceIntakeRepository = deviceIntakeRepository;

        this.customerRepository = customerRepository;
        this.emailService = emailService;
    }

    @Transactional
    @Override
    @PreAuthorize("hasAnyRole('ADMIN','RECEPTIONIST','MANAGER')")
    public DeviceIntakeDto registerAnOrder(String email, RegisterAnOrderRequest request,String siteUrl) throws MessagingException {

        User user = authService.findByEmail(email);

        DeviceIntake deviceIntake = new DeviceIntake();
        deviceIntake.setCreateAt(LocalDateTime.now());
        deviceIntake.setDeviceStatus(DeviceStatus.ACCEPTED);

        for (DeviceDto deviceDto : request.getDevices()){
            Device device = new Device();
            device.setDeviceType(deviceDto.getDeviceType());
            device.setModel(deviceDto.getModel());
            device.setSerialNumber(deviceDto.getSerialNumber());
            device.setManufacturer(deviceDto.getManuFacture());
            device.setAmount(deviceDto.getAmount());
            device.setProblemDescription(deviceDto.getProblemDescription());
            device.setDeviceCondition(deviceDto.getDeviceCondition());
            device.setAccessories(deviceDto.getAccessories());

            device.setDeviceIntake(deviceIntake);
            deviceIntake.getDevice().add(device);
        }


        Customer customer = new Customer();
        customer.setCustomerEmail(request.getCustomerEmail());
        customer.setCustomerPhoneNumber(request.getCustomerPhoneNumber());
        customer.setCustomerPickupPerson(request.getCustomerPickupPerson());
        customer.setCustomerFirstName(request.getCustomerFirstName());
        customer.setCustomerLastName(request.getCustomerLastName());
        customer.getDeviceIntake().add(deviceIntake);

        deviceIntake.setCustomer(customer);
        deviceIntake.setUser(user);
        deviceIntakeRepository.save(deviceIntake);

        if (request.getCustomerEmail() != null && !request.getCustomerEmail().isBlank()){
            emailService.warmNotification(customer,siteUrl);
        }

        return DeviceIntakeMapper.deviceIntakeDto(deviceIntake);

    }

    @Override
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','RECEPTIONIST','TECHNICIAN')")
    public DeviceIntakeDto orderDetailsById(Long id){
        Optional<DeviceIntake> deviceIntake = deviceIntakeRepository.findById(id);
        if (deviceIntake.isEmpty()){
            throw new NotFoundException("Material not found");
        }
        return DeviceIntakeMapper.deviceIntakeDto(deviceIntake.get());
    }
    @Override
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','RECEPTIONIST','TECHNICIAN')")
    public Page<DeviceIntakeDto>  findAllIntakeOrders(Pageable pageable,String search){
        if (search == null || search.isBlank()){
            return deviceIntakeRepository.findAllWithDevice(pageable).map(DeviceIntakeMapper :: deviceIntakeDto);
        }
        return deviceIntakeRepository.searchAllOrders(search,pageable).map(DeviceIntakeMapper :: deviceIntakeDto);
    }

    @Override
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','RECEPTIONIST','TECHNICIAN')")
    public Page<DeviceIntakeDto> findAllAcceptedOrders(Pageable pageable,String search){
        if (search == null || search.isBlank()){
            return deviceIntakeRepository.findAllDeviceIntakeAccepted(pageable).map(DeviceIntakeMapper :: deviceIntakeDto);
        }
        return deviceIntakeRepository.searchAllAcceptedOrders(search,pageable).map(DeviceIntakeMapper :: deviceIntakeDto);

    }

    @Override
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','RECEPTIONIST','TECHNICIAN')")
    public Page<DeviceIntakeDto> findAllInProgressOrders(Pageable pageable,String search) {
        if (search == null || search.isBlank()){
            return deviceIntakeRepository.findAllDeviceIntakeInProgress(pageable).map(DeviceIntakeMapper :: deviceIntakeDto);
        }
        return deviceIntakeRepository.searchAllDeviceIntakeInProgress(search,pageable).map(DeviceIntakeMapper :: deviceIntakeDto);
    }

    @Override
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','RECEPTIONIST','TECHNICIAN')")
    public Page<DeviceIntakeDto> findAllCompletedOrders(Pageable pageable,String search) {

        if (search == null || search.isBlank()){
            return  deviceIntakeRepository.findAllDeviceIntakeCompleted(pageable).map(DeviceIntakeMapper :: deviceIntakeDto);
        }
      return  deviceIntakeRepository.searchAllDeviceIntakeCompletedOrders(search,pageable).map(DeviceIntakeMapper :: deviceIntakeDto);
    }

    @Override
    @PreAuthorize("isAuthenticated()")
    public long countAllAcceptedOrders(){
        return deviceIntakeRepository.countAcceptedOrders();
    }

    @Override
    @PreAuthorize("isAuthenticated()")
    public long countAllInProgressOrders() {
        return deviceIntakeRepository.countInProgressOrders();
    }

    @Override
    @PreAuthorize("isAuthenticated()")
    public long countAllCompletedOrders() {
        return deviceIntakeRepository.countCompletedOrders();
    }

    @Override
    public long countAllOrders() {
        return deviceIntakeRepository.countAllOrders();
    }

}


