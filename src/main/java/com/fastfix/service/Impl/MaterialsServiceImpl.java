package com.fastfix.service.Impl;

import com.fastfix.dto.DeliveryDto;
import com.fastfix.dto.MaterialUsedDto;
import com.fastfix.dto.MaterialsDto;
import com.fastfix.entity.*;
import com.fastfix.enums.MaterialUnit;
import com.fastfix.exception.DeliveryAmountException;
import com.fastfix.exception.InvalidFileException;
import com.fastfix.exception.NotFoundException;
import com.fastfix.mapper.DeliveryMapper;
import com.fastfix.mapper.MaterialMapper;
import com.fastfix.mapper.MaterialsUsedMapper;
import com.fastfix.repository.DeliveryRepository;
import com.fastfix.repository.DeviceIntakeRepository;
import com.fastfix.repository.MaterialUsedRepository;
import com.fastfix.repository.MaterialsRepository;
import com.fastfix.request.CompleteOrderRequest;
import com.fastfix.request.CreateMaterialRequest;
import com.fastfix.request.MaterialsDeliveryRequest;
import com.fastfix.request.UpdateMaterialRequest;
import com.fastfix.service.MaterialsService;
import jakarta.mail.MessagingException;
import jakarta.transaction.Transactional;
import org.jspecify.annotations.Nullable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.*;

@Service
public class MaterialsServiceImpl implements MaterialsService {

    private final MaterialsRepository materialsRepository;
    private final AuthServiceImpl authService;
    private final DeviceIntakeRepository deviceIntakeRepository;
    private final MaterialUsedRepository materialUsedRepository;
    private final EmailServiceImpl emailService;
    private final DeliveryRepository deliveryRepository;

    public MaterialsServiceImpl(MaterialsRepository materialsRepository, AuthServiceImpl authService, DeviceIntakeRepository deviceIntakeRepository, MaterialUsedRepository materialUsedRepository, EmailServiceImpl emailService, DeliveryRepository deliveryRepository) {
        this.materialsRepository = materialsRepository;
        this.authService = authService;
        this.deviceIntakeRepository = deviceIntakeRepository;
        this.materialUsedRepository = materialUsedRepository;
        this.emailService = emailService;
        this.deliveryRepository = deliveryRepository;
    }


    @Override
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public MaterialsDto addNewMaterial(String email, CreateMaterialRequest request, MultipartFile file) throws IOException {
        User user = authService.findByEmail(email);

        Materials materials = new Materials();
        materials.setName(request.getName());
        materials.setDescription(request.getDescription());
        materials.setAmount(request.getAmount());
        materials.setMaterialUnit(MaterialUnit.PIECE);
        materials.setPackageSize(request.getPackageSize());
        materials.setPackageUnit(request.getPackageUnit());
        materials.setPrice(request.getPrice());
        materials.setCurrency(request.getCurrency());
        materials.setCreateAt(LocalDateTime.now());
        materials.setUser(user);


        if (file != null && !file.isEmpty()){
            String fileName = StringUtils.cleanPath(Objects.requireNonNull(file.getOriginalFilename()));

            if (fileName.contains("..")){
                throw new InvalidFileException("Invalid file name");
            }
            String contentType = file.getContentType();

            if (contentType == null || !(contentType.equals("image/jpeg") || contentType.equals("image/png")
            || contentType.equals("image/webp"))){
                throw new InvalidFileException("Only image files are allowed");
            }
            if (file.getSize() > 8 * 1024 * 1024){
                throw new InvalidFileException("Maximum file size is 8 MB");
            }
            materials.setPicture(file.getBytes());
        }

        materialsRepository.save(materials);
        return MaterialMapper.materialsDto(materials);
    }


    @Override
    public  long countAllMaterials(){
        return materialsRepository.countAllMaterials();
    }

    @PreAuthorize("hasAnyRole('ADMIN','MANAGER' ,'TECHNICIAN','RECEPTIONIST')")
    @Override
    public Page<MaterialsDto> findAllMaterials(Pageable pageable,String search){
        if (search == null || search.isBlank()){
            return materialsRepository.findAllMaterials(pageable).map(MaterialMapper :: materialsDto);
        }
        return materialsRepository.searchByName(search,pageable).map(MaterialMapper :: materialsDto);
    }

    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    @Override
    public Page<MaterialsDto> findAllDeletedMaterials(Pageable pageable, String search){
        if (search == null || search.isBlank()){
            return materialsRepository.findAllDeletedMaterials(pageable).map(MaterialMapper :: materialsDto);
        }
        return materialsRepository.searchAllDeletedMaterials(search,pageable).map(MaterialMapper :: materialsDto);
    }

    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    @Override
    public Long countAllDeletedMaterials(){
        return materialsRepository.countAllDeletedMaterials();
    }


    @PreAuthorize("hasAnyRole('ADMIN','MANAGER' ,'TECHNICIAN','RECEPTIONIST')")
    @Override
    public MaterialsDto getMaterialDetails(Long id) {
        Optional<Materials> materials = materialsRepository.findById(id);

        if (materials.isEmpty()){
            throw new NotFoundException("Material not found");
        }
        return MaterialMapper.materialsDto(materials.get());
    }

    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    @Override
    public MaterialsDto updateMaterial(Long id, UpdateMaterialRequest request,MultipartFile file) throws IOException {
        Materials materials = materialsRepository.getReferenceById(id);

         materials.setName(request.getName());
         materials.setDescription(request.getDescription());
         materials.setAmount(request.getAmount());
         materials.setPackageUnit(request.getPackageUnit());
         materials.setPackageSize(request.getPackageSize());
         materials.setMaterialUnit(request.getMaterialUnit());
         materials.setPrice(request.getPrice());
         materials.setCurrency(request.getCurrency());

         if (file != null && !file.isEmpty()){
             String fileName = StringUtils.cleanPath(Objects.requireNonNull(file.getOriginalFilename()));
             if (fileName.contains("..")){
                 throw new InvalidFileException("Invalid file name");
             }

             String contentType = file.getContentType();
             if (contentType == null || !(contentType.equals("image/jpeg") || contentType.equals("image/png")
             || contentType.equals("image/webp"))){
                 throw new InvalidFileException("Only image files are allowed");
             }
             if (file.getSize() > 8 * 1024 * 1024){
                 throw new InvalidFileException("Maximum file size is 8 MB");
             }
             materials.setPicture(file.getBytes());
         }
         materialsRepository.save(materials);
         return MaterialMapper.materialsDto(materials);
    }


    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    @Override
    @Transactional
    public List<DeliveryDto> materialsDelivery(String email, MaterialsDeliveryRequest request){
        User user = authService.findByEmail(email);
        List<Delivery> deliveries = new ArrayList<>();

        for (DeliveryDto dto : request.getDeliveryDto()){
            Materials materials = materialsRepository.findById(dto.getMaterials().getId()).orElseThrow(() ->
                    new NotFoundException("Could not Find Any Material with this number"));
            Delivery delivery = new Delivery();
            delivery.setUser(user);
            delivery.setMaterials(materials);
            delivery.setAmount(dto.getAmount());
            delivery.setDeliveredAt(LocalDateTime.now());
            materials.getDelivery().add(delivery);

            if (dto.getAmount().compareTo(BigDecimal.ZERO) <= 0){
             throw new DeliveryAmountException("Amount must be greater than 0");
            }

            materials.setAmount(materials.getAmount().add(dto.getAmount()));

            deliveries.add(delivery);
        }
        deliveryRepository.saveAll(deliveries);
        return deliveries.stream().map(DeliveryMapper :: deliveryDto).toList();
    }

    @Transactional
    @Override
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER' ,'TECHNICIAN','RECEPTIONIST')")
    public Page<DeliveryDto> deliveryMaterial(Long id,Pageable pageable,String search){
         materialsRepository.findById(id).orElseThrow(() -> new NotFoundException
                ("could not find material with this number"));
         if (search == null || search.isBlank()){
             return deliveryRepository.findByMaterialId(id,pageable).map(DeliveryMapper :: deliveryDto);
         }
         return deliveryRepository.searchMaterial(id,search,pageable).map(DeliveryMapper :: deliveryDto);
    }

    @PreAuthorize("hasAnyRole('ADMIN','MANAGER' ,'TECHNICIAN','RECEPTIONIST')")
    @Override
    public DeliveryDto findDeliveryById(Long id){
        Delivery delivery = deliveryRepository.findById(id).orElseThrow(() -> new NotFoundException("Could not found any " +
                "delivery with this number"));
        return DeliveryMapper.deliveryDto(delivery);
    }

    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    @Override
    public MaterialsDto softDeleteMaterial(Long id){
        Materials materials = materialsRepository.getReferenceById(id);
        materials.setDeleted(true);
        materialsRepository.save(materials);
        return MaterialMapper.materialsDto(materials);
    }
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    @Override
    public MaterialsDto recoverSoftDeletedMaterial(Long id){
        Materials materials = materialsRepository.getReferenceById(id);
        materials.setDeleted(false);
        materialsRepository.save(materials);
        return MaterialMapper.materialsDto(materials);
    }
}
