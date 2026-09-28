package com.jobportal.entity;
import jakarta.persistence.*; import lombok.*; import java.time.LocalDateTime;
@Entity @Getter @Setter @NoArgsConstructor
public class JobReport {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(fetch=FetchType.EAGER) private Job job;
 @ManyToOne(fetch=FetchType.EAGER) private User reportedBy;
 private String reason; private String status="OPEN"; private LocalDateTime createdAt=LocalDateTime.now();
}
