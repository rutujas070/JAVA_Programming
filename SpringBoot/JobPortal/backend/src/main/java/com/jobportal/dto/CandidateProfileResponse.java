package com.jobportal.dto;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CandidateProfileResponse {

    private Long id;

    private Long userId;

    private String email;

    private String phone;

    private String location;

    private String preferredJobRole;

    private String summary;

    private List<SkillRequest> skills;

    private List<EducationRequest> educations;

    private List<ExperienceRequest> experiences;

    private List<CertificationRequest> certifications;

    private List<ProjectRequest> projects;
}