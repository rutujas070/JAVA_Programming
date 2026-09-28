package com.jobportal.entity;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
@Entity @Getter @Setter @NoArgsConstructor
public class Job {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false) private String title;
 @Column(columnDefinition="TEXT") private String description;
 private String company; private String location; private String salary; private String experience; private String skills;
 private String jobType; private LocalDate deadline; private String status="ACTIVE";
 @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="recruiter_id",nullable=false) private User recruiter;
}
