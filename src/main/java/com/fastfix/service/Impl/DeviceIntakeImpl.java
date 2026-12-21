package com.fastfix.service.Impl;

import com.fastfix.dto.DeviceDto;
import com.fastfix.dto.DeviceIntakeDto;
import com.fastfix.dto.MaterialUsedDto;
import com.fastfix.dto.MaterialsDto;
import com.fastfix.entity.*;
import com.fastfix.enums.DeviceStatus;
import com.fastfix.exception.InvalidFileException;
import com.fastfix.exception.NotFoundException;
import com.fastfix.exception.OrderCannotBeDeletedException;
import com.fastfix.exception.OrderCompletedException;
import com.fastfix.mapper.DeviceIntakeMapper;
import com.fastfix.mapper.MaterialMapper;
import com.fastfix.mapper.MaterialsUsedMapper;
import com.fastfix.repository.*;
import com.fastfix.request.CompleteOrderRequest;
import com.fastfix.request.RegisterAnOrderRequest;
import com.fastfix.service.DeviceIntakeService;
import jakarta.mail.MessagingException;
import jakarta.transaction.Transactional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;


@Service
public class DeviceIntakeImpl implements DeviceIntakeService {

    private final AuthServiceImpl authService;
    private final DeviceIntakeRepository deviceIntakeRepository;
    private final CustomerRepository customerRepository;
    private final MaterialUsedRepository materialUsedRepository;
    private final EmailServiceImpl emailService;
    private final MaterialsRepository materialsRepository;
    private final InvoiceRepository invoiceRepository;
    private final InvoicePdfServiceImpl invoicePdfService;

    public DeviceIntakeImpl(AuthServiceImpl authService, DeviceIntakeRepository deviceIntakeRepository, CustomerRepository customerRepository, MaterialUsedRepository materialUsedRepository, EmailServiceImpl emailService, MaterialsRepository materialsRepository, InvoiceRepository invoiceRepository, InvoicePdfServiceImpl invoicePdfService) {
        this.authService = authService;
        this.deviceIntakeRepository = deviceIntakeRepository;
        this.customerRepository = customerRepository;
        this.materialUsedRepository = materialUsedRepository;
        this.emailService = emailService;
        this.materialsRepository = materialsRepository;
        this.invoiceRepository = invoiceRepository;
        this.invoicePdfService = invoicePdfService;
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
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','RECEPTIONIST','TECHNICIAN')")
    public Page<DeviceIntakeDto> findAllSoftDeletedOrders(Pageable pageable,String search){
        if (search == null || search.isBlank()){
            return deviceIntakeRepository.findAllSoftDeletedOrders(pageable).map(DeviceIntakeMapper :: deviceIntakeDto);
        }
        return deviceIntakeRepository.searchAllSoftDeletedOrders(search,pageable).map(DeviceIntakeMapper :: deviceIntakeDto);
    }
    @Override
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','RECEPTIONIST','TECHNICIAN')")
    public Long countAllSoftDeletedOrders(){
        return deviceIntakeRepository.countAllSoftDeletedOrders();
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

    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    @Transactional
    @Override
    public void softDeleteDeviceIntake(Long id){
        DeviceIntake deviceIntake = deviceIntakeRepository.findById(id).
                orElseThrow(() -> new NotFoundException("Could not Find Any Order with this number"));

        if (deviceIntake.getDeviceStatus() != DeviceStatus.ACCEPTED){
            throw new OrderCannotBeDeletedException("Cannot delete an order that has already been accepted ");
        }

        deviceIntake.setDeleted(true);
    }
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    @Transactional
    @Override
    public void  recoverOrder(Long id){
        DeviceIntake deviceIntake = deviceIntakeRepository.findById(id).orElseThrow(()->
                new NotFoundException("Could not Find Any Order with this number"));

        deviceIntake.setDeleted(false);
    }

    @Override
    @Transactional
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public void hardDelete(Long id){
        DeviceIntake deviceIntake = deviceIntakeRepository.findById(id).orElseThrow(() ->
                new NotFoundException("Could not Find Any Order with this number"));
        deviceIntakeRepository.deleteById(deviceIntake.getId());
    }


    @PreAuthorize("hasAnyRole('ADMIN','TECHNICIAN')")
    @Override
    public DeviceIntakeDto startOrder(Long id,String email) throws MessagingException {
        DeviceIntake deviceIntake = deviceIntakeRepository.getReferenceById(id);
        User user = authService.findByEmail(email);
        deviceIntake.setDeviceStatus(DeviceStatus.IN_PROGRESS);

        if (deviceIntake.getCustomer().getCustomerEmail() != null &&
                !deviceIntake.getCustomer().getCustomerEmail().isBlank()){
         emailService.startOderEmail(deviceIntake.getCustomer().getCustomerEmail(),
                 deviceIntake.getCustomer().getCustomerFirstName(),user);
        }
        deviceIntakeRepository.save(deviceIntake);
        return DeviceIntakeMapper.deviceIntakeDto(deviceIntake);
    }

    @PreAuthorize("hasAnyRole('ADMIN','TECHNICIAN')")
    @Transactional
    @Override
    public List<MaterialUsedDto> completeOrder(Long id, String email, CompleteOrderRequest request) throws Exception {

        DeviceIntake deviceIntake = deviceIntakeRepository.getReferenceById(id);
        if (deviceIntake.getDeviceStatus() == DeviceStatus.COMPLETED){
            throw new OrderCompletedException("this Order has Been Completed");
        }
        User user = authService.findByEmail(email);
        List<MaterialUsed> materialUsedList = new ArrayList<>();

        BigDecimal summaryPriceNet = BigDecimal.ZERO;
        Invoice invoice = new Invoice();
        invoice.setCreateAt(LocalDateTime.now());
        invoice.setDeviceIntake(deviceIntake);

        for (MaterialUsedDto dto : request.getMaterialUsedDto()){
            Materials materials = materialsRepository.findById(dto.getMaterialsDto().getId()).
                    orElseThrow(() ->new  NotFoundException("Could Not Find this Material"));

            MaterialUsed materialUsed = new MaterialUsed();
            materialUsed.setAmountUsed(dto.getAmountUsed());
            materialUsed.setTechnicianNote(dto.getTechnicianNote());
            materialUsed.setCompletedAt(LocalDateTime.now());

            materialUsed.setCompletedBy(user.getId());
            materialUsed.setDeviceIntake(deviceIntake.getId());
            materialUsed.setMaterials(materials);

            if (materials.getAmount().compareTo(dto.getAmountUsed()) < 0 ||
                    dto.getAmountUsed().compareTo(BigDecimal.ZERO) <= 0 ){
                throw new NotFoundException("Insufficient material quantity");
            }
            materialUsedList.add(materialUsed);
            materials.setAmount(materials.getAmount().subtract(materialUsed.getAmountUsed()));
            BigDecimal materialsPrice  = materials.getPrice().multiply(dto.getAmountUsed());

            invoice.getMaterialUsed().add(materialUsed);

            materialUsed.setInvoice(invoice);

            summaryPriceNet = summaryPriceNet.add(materialsPrice);

        }
        BigDecimal summaryPriceGross = summaryPriceNet.multiply(new BigDecimal("1.23"))
                .setScale(2, RoundingMode.HALF_UP);

        summaryPriceNet = summaryPriceNet.setScale(2,RoundingMode.HALF_UP);


        invoice.setSummaryPriceGross(summaryPriceGross);
        invoice.setSummaryPriceNet(summaryPriceNet);
        invoice.setDeviceIntake(deviceIntake);
        invoice.setCustomer(deviceIntake.getCustomer());
        deviceIntake.getInvoice().add(invoice);
        invoice.setCompletedBy(user);
        invoiceRepository.save(invoice);

        byte[] pdf =  invoicePdfService.generateInvoicePdf(invoice);
        invoice.setInvoicePdf(pdf);
        invoiceRepository.save(invoice);

        if (deviceIntake.getCustomer().getCustomerEmail() != null && !deviceIntake.getCustomer().
                getCustomerEmail().isBlank()){
            emailService.completeOrderNotificationEmail(user,deviceIntake.getCustomer().getCustomerFirstName(),
                    deviceIntake.getCustomer().getCustomerEmail(),pdf,invoice.getId());
        }




        deviceIntake.setDeviceStatus(DeviceStatus.COMPLETED);
        materialUsedRepository.saveAll(materialUsedList);
        return materialUsedList.stream().map(MaterialsUsedMapper:: materialUsedDto).toList();
    }

    @Transactional
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','RECEPTIONIST')")
    @Override
    public void returnOrderToAccepted(Long id){
        DeviceIntake deviceIntake= deviceIntakeRepository.findById(id).orElseThrow(() ->
                new NotFoundException("Could not find Any Order with this Number"));

        deviceIntake.setDeviceStatus(DeviceStatus.ACCEPTED);

    }

    @Transactional
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','RECEPTIONIST')")
    @Override
    public void closeOrder(Long id,String email) throws MessagingException {

      DeviceIntake deviceIntake = deviceIntakeRepository.getReferenceById(id);

      User user = authService.findByEmail(email);

      if (deviceIntake.getCustomer().getCustomerEmail() != null &&
      !deviceIntake.getCustomer().getCustomerEmail().isBlank()){
       emailService.closeOrderByEmployee(user,deviceIntake.getCustomer().getCustomerFirstName(),
               deviceIntake.getCustomer().getCustomerEmail());
      }
      if (deviceIntake.getDeviceStatus() != DeviceStatus.COMPLETED){
        throw new InvalidFileException("Only completed orders can be closed");
      }

      deviceIntake.setDeviceStatus(DeviceStatus.CLOSED);
    }

    @Override
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','RECEPTIONIST','TECHNICIAN')")
    public Page<DeviceIntakeDto> findAllClosedOrders(Pageable pageable,String search){
        if (search == null || search.isBlank()){
            return deviceIntakeRepository.findAllClosedOrders(pageable).map(DeviceIntakeMapper :: deviceIntakeDto);
        }
        return deviceIntakeRepository.searchAllClosedOrders(search,pageable).map(DeviceIntakeMapper :: deviceIntakeDto);
    }

    @Override
    @PreAuthorize("isAuthenticated()")
    public long countAllClosedOrders(){
        return deviceIntakeRepository.countAllClosedOrders();
    }
}


