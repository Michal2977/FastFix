package com.fastfix.controller;

import com.fastfix.dto.DeliveryDto;
import com.fastfix.exception.InvalidFileException;
import com.fastfix.exception.NotFoundException;
import com.fastfix.request.CreateMaterialRequest;
import com.fastfix.request.MaterialsDeliveryRequest;
import com.fastfix.request.UpdateMaterialRequest;
import com.fastfix.response.ApiResponse;
import com.fastfix.service.Impl.MaterialsServiceImpl;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api")
public class MaterialsController {

    private final MaterialsServiceImpl materialsService;

    public MaterialsController(MaterialsServiceImpl materialsService) {
        this.materialsService = materialsService;
    }

    @PostMapping("/add-material")
    public ResponseEntity<?> addNewMaterial(Authentication authentication, @Valid @RequestPart("request")CreateMaterialRequest request
    , @RequestPart(value = "file" ,required = false)MultipartFile file){
        try {
           materialsService.addNewMaterial(authentication.getName(),request,file);
           return ResponseEntity.ok().body(new ApiResponse("Material has been successfully added"));
        }catch (InvalidFileException e){
            return ResponseEntity.badRequest().body(new ApiResponse(e.getMessage()));
        }
        catch (Exception e){
            return ResponseEntity.internalServerError().body(new ApiResponse("Something Went Wrong Try Again Later"));
        }
    }

    @GetMapping("/all-materials")
    public ResponseEntity<?> findAllMaterials(@PageableDefault(size = 10)Pageable pageable,
    @RequestParam(value = "search",required = false)String search){
        return ResponseEntity.ok().body(materialsService.findAllMaterials(pageable,search));
    }

    @GetMapping("/deleted-materials")
    public ResponseEntity<?> findAllDeletedMaterials(@PageableDefault(size = 10)Pageable pageable,
                                                     @RequestParam("search")String search){
        return ResponseEntity.ok().body(materialsService.findAllDeletedMaterials(pageable,search));
    }

    @GetMapping("/count-deleted")
    public ResponseEntity<?> countAllDeletedMaterials(){
        return ResponseEntity.ok().body(materialsService.countAllDeletedMaterials());
    }

    @GetMapping("/count-materials")
    public ResponseEntity<Long> countAllMaterials(){
        return ResponseEntity.ok().body(materialsService.countAllMaterials());
    }
    @GetMapping("/find-material/{id}")
    public ResponseEntity<?> findMaterialById(@PathVariable("id")Long id){
        try {
            return ResponseEntity.ok().body(materialsService.getMaterialDetails(id));
        }catch (NotFoundException e){
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(new ApiResponse(e.getMessage()));
        }
    }

    @PutMapping("/update-material/{id}")
    public ResponseEntity<?> updateMaterial(@PathVariable("id")Long id, @Valid @RequestPart("request")UpdateMaterialRequest request
    ,@RequestPart(value = "file",required = false) MultipartFile file){
        try {
            materialsService.updateMaterial(id,request,file);
            return ResponseEntity.ok().body(new ApiResponse("Material has been updated"));
        }catch (InvalidFileException e){
            return ResponseEntity.badRequest().body(new ApiResponse(e.getMessage()));
        }
        catch (Exception e){
            return ResponseEntity.internalServerError().body(new ApiResponse("Something Went Wrong Try Again Later"));
        }
    }

    @PostMapping("/material-delivery")
    public ResponseEntity<?> materialsDelivery(Authentication authentication,
                                               @Valid @RequestBody MaterialsDeliveryRequest request){
         materialsService.materialsDelivery(authentication.getName(),request);
        return ResponseEntity.ok().body(new ApiResponse("The quantity of materials has been updated"));
    }

    @GetMapping("/delivery-material/{id}")
    public ResponseEntity<?> materialDeliveryHistory(@PathVariable("id")Long id,@PageableDefault(size = 10) Pageable pageable,
                                                     @RequestParam(value = "search",required = false)String search){
        return ResponseEntity.ok().body(materialsService.deliveryMaterial(id,pageable,search));
    }

    @GetMapping("/delivery-details/{id}")
    public ResponseEntity<?> deliveryDetailsById(@PathVariable("id")Long id){
        return ResponseEntity.ok().body(materialsService.findDeliveryById(id));
    }

    @PutMapping("/soft-delete/{id}")
    public ResponseEntity<?> softDeleteMaterialById(@PathVariable("id")Long id){
        return ResponseEntity.ok().body(materialsService.softDeleteMaterial(id));
    }
    @PutMapping("/recover-material/{id}")
    public ResponseEntity<?> recoverSoftDeletedMaterial(@PathVariable("id")Long id){
        return ResponseEntity.ok().body(materialsService.recoverSoftDeletedMaterial(id));
    }
}
