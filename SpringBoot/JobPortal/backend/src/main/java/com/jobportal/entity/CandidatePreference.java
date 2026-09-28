package com.jobportal.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "candidate_preferences")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CandidatePreference {

 @Id
 @GeneratedValue(strategy = GenerationType.IDENTITY)
 private Long id;

 @OneToOne(fetch = FetchType.EAGER)
 @JoinColumn(
         name = "candidate_id",
         unique = true,
         nullable = false
 )
 private CandidateProfile candidateProfile;

 private String preferredJobRole;

 private String location;

 private String jobType;
}