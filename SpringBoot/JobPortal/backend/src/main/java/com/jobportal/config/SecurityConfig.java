//package com.jobportal.config;
//import com.jobportal.security.JwtAuthenticationFilter; import org.springframework.context.annotation.*; import org.springframework.security.config.annotation.web.builders.HttpSecurity; import org.springframework.security.config.http.SessionCreationPolicy; import org.springframework.security.web.*; import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
//@Configuration public class SecurityConfig {
// private final JwtAuthenticationFilter jwt; public SecurityConfig(JwtAuthenticationFilter j){jwt=j;}
// @Bean SecurityFilterChain securityFilterChain(HttpSecurity http)throws Exception{return http.csrf(c->c.disable()).cors(c->{}).sessionManagement(s->s.sessionCreationPolicy(SessionCreationPolicy.STATELESS)).authorizeHttpRequests(a->a.requestMatchers("/api/auth/**","/uploads/**").permitAll().requestMatchers("/api/candidate/**").hasRole("CANDIDATE").requestMatchers("/api/recruiter/**").hasRole("RECRUITER").requestMatchers("/api/admin/**").hasRole("ADMIN").anyRequest().authenticated()).addFilterBefore(jwt,UsernamePasswordAuthenticationFilter.class).build();}
//}

package com.jobportal.config;

import com.jobportal.security.JwtAuthenticationFilter;

import org.springframework.context.annotation.*;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.*;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.core.Authentication;

@Configuration
public class SecurityConfig {

 private final JwtAuthenticationFilter jwt;

 public SecurityConfig(JwtAuthenticationFilter j) {
  this.jwt = j;
 }

 @Bean
 SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

  return http
          .csrf(c -> c.disable())
          .cors(c -> {})
          .sessionManagement(s ->
                  s.sessionCreationPolicy(
                          SessionCreationPolicy.STATELESS
                  )
          )
          .authorizeHttpRequests(a -> a

                  .requestMatchers(
                          "/api/auth/**",
                          "/uploads/**"
                  ).permitAll()

                  .requestMatchers("/api/candidate/**")
                  .hasRole("CANDIDATE")

                  .requestMatchers("/api/recruiter/**")
                  .hasRole("RECRUITER")

                  .requestMatchers("/api/admin/**")
                  .hasRole("ADMIN")

                  .anyRequest()
                  .authenticated()
          )
          .addFilterBefore(
                  jwt,
                  UsernamePasswordAuthenticationFilter.class
          )
          .build();
 }
}