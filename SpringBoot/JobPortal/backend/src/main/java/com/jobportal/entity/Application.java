package com.jobportal.entity;
import jakarta.persistence.*; import lombok.*; import java.time.LocalDateTime;
@Entity @Getter @Setter @NoArgsConstructor
public class Application {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(fetch=FetchType.EAGER) private Job job;
 @ManyToOne(fetch=FetchType.EAGER) private User candidate;
 private String status="PENDING"; private LocalDateTime appliedAt=LocalDateTime.now();
 @Column(columnDefinition="TEXT") private String recruiterFeedback;
}
