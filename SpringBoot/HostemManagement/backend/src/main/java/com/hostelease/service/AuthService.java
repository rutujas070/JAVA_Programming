package com.hostelease.service;

import com.hostelease.dto.*;
import com.hostelease.entity.Role;
import com.hostelease.entity.User;
import com.hostelease.repository.UserRepository;
import com.hostelease.security.JwtService;

import lombok.RequiredArgsConstructor;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public RegisterResponse register(RegisterRequest request) {


        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .contactNumber(request.getContactNumber())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(request.getRole())
                .registrationCompleted(false)
                .createdAt(LocalDateTime.now())
                .build();

        user = userRepository.save(user);

        return new RegisterResponse(
                user.getId(),
                "User Registered Successfully"
        );
    }

    public AuthResponse login(LoginRequest request) {



        User user = userRepository.findByEmail(
                        request.getEmail())
                .orElseThrow(
                        () -> new RuntimeException("User not found"));

        if(user.getRole() == Role.STUDENT &&
                !user.isApproved()) {

            throw new RuntimeException(
                    "Waiting For Rector Approval"
            );
        }

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {

            throw new RuntimeException(
                    "Invalid Password");
        }

        String token =
                jwtService.generateToken(
                        user.getEmail(),
                        user.getRole().name());

        return AuthResponse.builder()
                .id(user.getId())
                .token(token)
                .role(user.getRole().name())
                .registrationCompleted(
                        user.isRegistrationCompleted())
                .approved(user.isApproved())
                .build();
    }
}