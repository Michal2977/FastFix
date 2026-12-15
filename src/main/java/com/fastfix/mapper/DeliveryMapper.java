package com.fastfix.mapper;

import com.fastfix.dto.DeliveryDto;
import com.fastfix.entity.Delivery;


public class DeliveryMapper {
    public static DeliveryDto deliveryDto(Delivery delivery){
        return new DeliveryDto(delivery.getId(),delivery.getAmount(),delivery.getDeliveredAt(),
                MaterialMapper.materialsDto(delivery.getMaterials()),
                UserMapper.userDto(delivery.getUser()));
    }
}
