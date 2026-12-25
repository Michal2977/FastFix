package com.fastfix.service;

import com.fastfix.dto.DeliveryDto;
import com.fastfix.dto.MaterialUsedDto;
import com.fastfix.dto.MaterialsDto;
import com.fastfix.request.CompleteOrderRequest;
import com.fastfix.request.CreateMaterialRequest;
import com.fastfix.request.MaterialsDeliveryRequest;
import com.fastfix.request.UpdateMaterialRequest;
import jakarta.mail.MessagingException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

public interface MaterialsService {
    MaterialsDto addNewMaterial(String email, CreateMaterialRequest request, MultipartFile file) throws IOException;
    Page<MaterialsDto> findAllMaterials(Pageable pageable,String search);
    long countAllMaterials();
    MaterialsDto getMaterialDetails(Long id);
    MaterialsDto updateMaterial(Long id, UpdateMaterialRequest request, MultipartFile file) throws IOException;
    List<DeliveryDto> materialsDelivery(String email, MaterialsDeliveryRequest request);
    Page<DeliveryDto> deliveryMaterial(Long id,Pageable pageable,String search);
    DeliveryDto findDeliveryById(Long id);
    MaterialsDto softDeleteMaterial(Long id);
    MaterialsDto recoverSoftDeletedMaterial(Long id);
    Page<MaterialsDto> findAllDeletedMaterials(Pageable pageable, String search);
    Long countAllDeletedMaterials();
}
