package com.jobportal.config;

import com.jobportal.security.JwtAuthenticationFilter;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;

import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(
            JwtAuthenticationFilter jwtAuthenticationFilter
    ) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http
    ) throws Exception {

        http

                // =============================================
                // CSRF
                // =============================================

                .csrf(
                        csrf -> csrf.disable()
                )

                // =============================================
                // CORS
                // =============================================

                .cors(
                        cors -> {}
                )

                // =============================================
                // SESSION
                // =============================================

                .sessionManagement(
                        session ->
                                session.sessionCreationPolicy(
                                        SessionCreationPolicy.STATELESS
                                )
                )

                // =============================================
                // AUTHORIZATION
                // =============================================

                .authorizeHttpRequests(
                        auth -> auth

                                // PUBLIC
                                .requestMatchers(
                                        "/api/auth/**"
                                )
                                .permitAll()

                                // CANDIDATE
                                .requestMatchers(
                                        "/api/candidate/**"
                                )
                                .hasRole("CANDIDATE")

                                // RECRUITER
                                .requestMatchers(
                                        "/api/recruiter/**"
                                )
                                .hasRole("RECRUITER")

                                // ADMIN
                                .requestMatchers(
                                        "/api/admin/**"
                                )
                                .hasRole("ADMIN")

                                // EVERYTHING ELSE
                                .anyRequest()
                                .authenticated()
                );

        // =============================================
        // JWT FILTER
        // =============================================

        http.addFilterBefore(
                jwtAuthenticationFilter,
                UsernamePasswordAuthenticationFilter.class
        );

        return http.build();
    }
}