package com.jobportal.entity;
import jakarta.persistence.*; import lombok.*; import java.time.LocalDateTime;
@Entity @Getter @Setter @NoArgsConstructor
public class Notification {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(fetch=FetchType.EAGER) private User user;
 private String title; @Column(columnDefinition="TEXT") private String message; private boolean readFlag=false; private LocalDateTime createdAt=LocalDateTime.now();
}
