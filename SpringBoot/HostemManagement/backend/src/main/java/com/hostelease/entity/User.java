package com.hostelease.entity;

import jakarta.persistence.*;
import jdk.jfr.BooleanFlag;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(unique = true)
    private String email;

    private String password;

    private String contactNumber;

    @Enumerated(EnumType.STRING)
    private Role role;

    private boolean registrationCompleted;

    private boolean approved ;

    private LocalDateTime createdAt;
}