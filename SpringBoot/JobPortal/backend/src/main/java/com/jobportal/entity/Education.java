package com.jobportal.entity;
import jakarta.persistence.*; import lombok.*;
@Entity @Getter @Setter @NoArgsConstructor @Builder @AllArgsConstructor
public class Education { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id; @ManyToOne(fetch=FetchType.LAZY) private CandidateProfile candidateProfile; private String degreeType; private String branch; private String collegeName; private Integer startYear; private Integer endYear; }
