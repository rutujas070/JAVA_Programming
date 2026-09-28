package com.jobportal.entity;
import jakarta.persistence.*; import lombok.*; import java.time.LocalDateTime;
@Entity @Getter @Setter @NoArgsConstructor
public class TestAttempt {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(fetch=FetchType.EAGER) private User candidate;
 private String category; private String level; private Integer score; private Integer totalMarks; private Integer durationMinutes;
 private LocalDateTime completedAt=LocalDateTime.now();
}
