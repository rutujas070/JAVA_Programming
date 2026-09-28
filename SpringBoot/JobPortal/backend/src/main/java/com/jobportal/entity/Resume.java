package com.jobportal.entity;
import jakarta.persistence.*; import lombok.*; import java.time.LocalDateTime;
@Entity @Getter @Setter @NoArgsConstructor
public class Resume {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(fetch=FetchType.LAZY) private User candidate;
 private String fileName; private String filePath; private boolean primaryResume; private LocalDateTime uploadedAt=LocalDateTime.now();
}
