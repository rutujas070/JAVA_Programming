package com.jobportal.entity;
import jakarta.persistence.*; import lombok.*; import java.time.LocalDateTime;
@Entity @Getter @Setter @NoArgsConstructor
public class Interview {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(fetch=FetchType.EAGER) private Application application;
 private LocalDateTime scheduledAt; private String interviewType; private String status="SCHEDULED";
 @Column(columnDefinition="TEXT") private String feedback; private Integer score;
}
