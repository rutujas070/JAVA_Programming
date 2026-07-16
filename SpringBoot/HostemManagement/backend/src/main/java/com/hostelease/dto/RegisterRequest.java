package com.hostelease.dto;

import com.hostelease.entity.Role;
import lombok.Data;

@Data
public class RegisterRequest {

    private String name;

    private String email;

    private String password;

    private String contactNumber;

    private Role role;
}