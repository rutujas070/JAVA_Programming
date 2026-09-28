package com.jobportal.service;
import com.jobportal.config.AdminConfig; import com.jobportal.dto.*; import com.jobportal.entity.*; import com.jobportal.repository.UserRepository; import com.jobportal.security.JwtService; import org.springframework.security.crypto.password.PasswordEncoder; import org.springframework.stereotype.Service;
@Service public class AuthService {
 private final UserRepository repo; private final PasswordEncoder encoder; private final JwtService jwt;
 public AuthService(UserRepository r,PasswordEncoder e,JwtService j){repo=r;encoder=e;jwt=j;}
 public User register(RegisterRequest r){if(repo.existsByEmail(r.getEmail()))throw new RuntimeException("Email already registered");Role role;try{role=Role.valueOf(r.getRole().toUpperCase());}catch(Exception e){throw new RuntimeException("Role must be CANDIDATE or RECRUITER");}User u=new User();u.setName(r.getName());u.setEmail(r.getEmail());u.setPassword(encoder.encode(r.getPassword()));u.setRole(role);u.setEnabled(true);return repo.save(u);}
 public String login(LoginRequest r){String e=r.getEmail();if((e.equals(AdminConfig.ADMIN1_EMAIL)&&r.getPassword().equals(AdminConfig.ADMIN1_PASSWORD))||(e.equals(AdminConfig.ADMIN2_EMAIL)&&r.getPassword().equals(AdminConfig.ADMIN2_PASSWORD)))return jwt.generateToken(e,"ADMIN");User u=repo.findByEmail(e).orElseThrow(()->new RuntimeException("Invalid email or password"));if(!u.isEnabled()||!encoder.matches(r.getPassword(),u.getPassword()))throw new RuntimeException("Invalid email or password");return jwt.generateToken(e,u.getRole().name());}
}
