package com.hostelease.entity;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
@Entity
@Table(name = "notifications")
@Getter
@Setter
@NoArgsConstructor
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    private String message;

    private String targetRole;

   private String createdAt;
    public Notification(String title, String message,
                        String targetRole, String createdAt) {
        this.title = title;
        this.message = message;
        this.targetRole = targetRole;
        this.createdAt = createdAt;
    }


}