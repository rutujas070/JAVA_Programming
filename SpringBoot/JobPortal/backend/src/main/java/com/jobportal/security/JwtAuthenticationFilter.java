package com.jobportal.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;

import org.springframework.security.core.authority.SimpleGrantedAuthority;

import org.springframework.security.core.context.SecurityContextHolder;

import org.springframework.stereotype.Component;

import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

import java.util.List;

@Component
public class JwtAuthenticationFilter
        extends OncePerRequestFilter {


    private final JwtService jwtService;


    public JwtAuthenticationFilter(
            JwtService jwtService
    ) {

        this.jwtService = jwtService;
    }


    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    )
            throws ServletException, IOException {


        // =================================================
        // GET AUTHORIZATION HEADER
        // =================================================

        String authHeader =
                request.getHeader(
                        "Authorization"
                );


        // =================================================
        // CHECK BEARER TOKEN
        // =================================================

        if (
                authHeader == null
                        ||
                        !authHeader.startsWith("Bearer ")
        ) {

            filterChain.doFilter(
                    request,
                    response
            );

            return;
        }


        // =================================================
        // EXTRACT TOKEN
        // =================================================

        String token =
                authHeader.substring(7);


        try {

            // =============================================
            // EXTRACT EMAIL
            // =============================================

            String email =
                    jwtService.extractEmail(
                            token
                    );


            // =============================================
            // EXTRACT ROLE
            // =============================================

            String role =
                    jwtService.extractRole(
                            token
                    );


            // =============================================
            // CHECK IF USER ALREADY AUTHENTICATED
            // =============================================

            if (
                    email != null
                            &&
                            SecurityContextHolder
                                    .getContext()
                                    .getAuthentication()
                                    == null
            ) {


                // =========================================
                // CREATE AUTHORITY
                // =========================================

                SimpleGrantedAuthority authority =
                        new SimpleGrantedAuthority(
                                "ROLE_" + role
                        );


                // =========================================
                // CREATE AUTHENTICATION
                // =========================================

                UsernamePasswordAuthenticationToken authentication =
                        new UsernamePasswordAuthenticationToken(

                                email,

                                null,

                                List.of(authority)

                        );


                // =========================================
                // STORE AUTHENTICATION
                // =========================================

                SecurityContextHolder
                        .getContext()
                        .setAuthentication(
                                authentication
                        );
            }


        } catch (Exception e) {

            System.out.println(
                    "Invalid JWT token"
            );
        }


        // =================================================
        // CONTINUE FILTER CHAIN
        // =================================================

        filterChain.doFilter(
                request,
                response
        );
    }
}