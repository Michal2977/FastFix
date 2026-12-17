package com.fastfix.mapper;

import com.fastfix.dto.MaterialUsedDto;
import com.fastfix.entity.MaterialUsed;

public class MaterialsUsedMapper {

    public static MaterialUsedDto materialUsedDto(MaterialUsed materialUsed){
        return new MaterialUsedDto(materialUsed.getAmountUsed(),
                materialUsed.getTechnicianNote(),
                materialUsed.getCompletedAt(),
                materialUsed.getCompletedBy(),
                materialUsed.getDeviceIntake(),
                MaterialMapper.materialsDto(materialUsed.getMaterials()));
    }
}
