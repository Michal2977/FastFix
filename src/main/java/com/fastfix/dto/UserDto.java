package com.fastfix.dto;

import lombok.Getter;
import lombok.Setter;

import java.util.List;
import java.util.Set;

@Getter
@Setter
public class UserDto {

    private Long id;
    private String firstName;
    private String lastName;
    private String email;
    private Set<RoleDto> roleDto;
    private String picture;
    private List<DeviceIntakeDto> deviceIntakeDto;
    private boolean fired;
    private String terminationReason;


    public UserDto() {
    }

    public UserDto(Long id, String firstName, String lastName, String email, Set<RoleDto> roleDto,
                   String picture, List<DeviceIntakeDto> deviceIntakeDto,boolean fired,String terminationReason) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.roleDto = roleDto;
        this.picture = picture;
        this.deviceIntakeDto = deviceIntakeDto;
        this.fired= fired;
        this.terminationReason= terminationReason;

    }
}
