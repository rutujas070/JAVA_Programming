package com.hostelease.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AuthResponse {
    private Long id;

    private String token;

    private String role;

    private boolean registrationCompleted;
    private boolean approved;
}