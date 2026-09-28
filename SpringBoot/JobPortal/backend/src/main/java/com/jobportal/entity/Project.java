package com.jobportal.entity;
import jakarta.persistence.*; import lombok.*;
@Entity @Getter @Setter @NoArgsConstructor @Builder @AllArgsConstructor
public class Project { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id; @ManyToOne(fetch=FetchType.LAZY) private CandidateProfile candidateProfile; private String title; @Column(columnDefinition="TEXT") private String summary; }
