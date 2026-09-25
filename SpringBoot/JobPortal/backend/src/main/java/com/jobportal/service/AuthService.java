package com.jobportal.service;

import com.jobportal.config.AdminConfig;
import com.jobportal.dto.LoginRequest;
import com.jobportal.dto.RegisterRequest;
import com.jobportal.entity.Role;
import com.jobportal.entity.User;
import com.jobportal.repository.UserRepository;
import com.jobportal.security.JwtService;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;

    private final JwtService jwtService;


    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService
    ) {

        this.userRepository = userRepository;

        this.passwordEncoder = passwordEncoder;

        this.jwtService = jwtService;
    }


    // =====================================================
    // REGISTER
    // =====================================================

    public User register(RegisterRequest request) {

        if (userRepository.existsByEmail(
                request.getEmail()
        )) {

            throw new RuntimeException(
                    "Email already registered"
            );
        }


        Role role;

        try {

            role = Role.valueOf(
                    request.getRole().toUpperCase()
            );

        } catch (Exception e) {

            throw new RuntimeException(
                    "Role must be CANDIDATE or RECRUITER"
            );
        }


        User user = new User();

        user.setName(
                request.getName()
        );

        user.setEmail(
                request.getEmail()
        );

        user.setPassword(
                passwordEncoder.encode(
                        request.getPassword()
                )
        );

        user.setRole(role);

        user.setEnabled(true);


        return userRepository.save(user);
    }


    // =====================================================
    // LOGIN
    // =====================================================

    public String login(LoginRequest request) {

        String email =
                request.getEmail();

        String password =
                request.getPassword();


        // =================================================
        // STATIC ADMIN 1
        // =================================================

        if (
                email.equals(
                        AdminConfig.ADMIN1_EMAIL
                )
                        &&
                        password.equals(
                                AdminConfig.ADMIN1_PASSWORD
                        )
        ) {

            return jwtService.generateToken(
                    email,
                    "ADMIN"
            );
        }


        // =================================================
        // STATIC ADMIN 2
        // =================================================

        if (
                email.equals(
                        AdminConfig.ADMIN2_EMAIL
                )
                        &&
                        password.equals(
                                AdminConfig.ADMIN2_PASSWORD
                        )
        ) {

            return jwtService.generateToken(
                    email,
                    "ADMIN"
            );
        }


        // =================================================
        // NORMAL USER LOGIN
        // =================================================

        User user =
                userRepository
                        .findByEmail(email)
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "Invalid email or password"
                                )
                        );


        if (!user.isEnabled()) {

            throw new RuntimeException(
                    "Account is disabled"
            );
        }


        boolean passwordMatches =
                passwordEncoder.matches(
                        password,
                        user.getPassword()
                );


        if (!passwordMatches) {

            throw new RuntimeException(
                    "Invalid email or password"
            );
        }


        return jwtService.generateToken(
                user.getEmail(),
                user.getRole().name()
        );
    }
}