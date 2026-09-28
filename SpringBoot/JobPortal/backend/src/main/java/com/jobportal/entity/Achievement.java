package com.jobportal.entity;
import jakarta.persistence.*; import lombok.*; import java.time.LocalDateTime;
@Entity @Getter @Setter @NoArgsConstructor
public class Achievement {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(fetch=FetchType.EAGER) private User candidate;
 private String title; @Column(columnDefinition="TEXT") private String description; private Integer points; private LocalDateTime unlockedAt=LocalDateTime.now();
}
