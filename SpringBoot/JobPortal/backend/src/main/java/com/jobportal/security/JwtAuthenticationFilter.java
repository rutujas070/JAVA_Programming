package com.jobportal.security;

import jakarta.servlet.*;
import jakarta.servlet.http.*;

import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;

import java.io.IOException;
import java.util.List;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

 private final JwtService jwt;

 public JwtAuthenticationFilter(JwtService j) {
  this.jwt = j;
 }

 @Override
 protected void doFilterInternal(
         HttpServletRequest req,
         HttpServletResponse res,
         FilterChain chain
 ) throws ServletException, IOException {

  String header = req.getHeader("Authorization");

  if (header != null && header.startsWith("Bearer ")) {

   try {
    String token = header.substring(7);

    if (jwt.isTokenValid(token)) {

     String email = jwt.extractEmail(token);
     String role = jwt.extractRole(token);

     System.out.println("JWT EMAIL = " + email);
     System.out.println("JWT ROLE = " + role);

     if (email != null &&
             role != null &&
             SecurityContextHolder
                     .getContext()
                     .getAuthentication() == null) {

      String authority = role.startsWith("ROLE_")
              ? role
              : "ROLE_" + role;

      System.out.println(
              "JWT AUTHORITY = " + authority
      );

      UsernamePasswordAuthenticationToken authentication =
              new UsernamePasswordAuthenticationToken(
                      email,
                      null,
                      List.of(
                              new SimpleGrantedAuthority(
                                      authority
                              )
                      )
              );

      SecurityContextHolder
              .getContext()
              .setAuthentication(authentication);
     }
    }

   } catch (Exception e) {
    e.printStackTrace();
   }
  }
  System.out.println("REQUEST = " + req.getMethod() + " " + req.getRequestURI());
  chain.doFilter(req, res);
  var auth = SecurityContextHolder
          .getContext()
          .getAuthentication();

  System.out.println("===== SECURITY DEBUG =====");
  System.out.println("REQUEST = " +
          req.getMethod() + " " + req.getRequestURI());

  System.out.println("AUTH = " + auth);

  if (auth != null) {
   System.out.println("AUTH NAME = " + auth.getName());
   System.out.println("AUTH AUTHORITIES = " +
           auth.getAuthorities());
   System.out.println("AUTHENTICATED = " +
           auth.isAuthenticated());
  }

  System.out.println("==========================");
 }
}