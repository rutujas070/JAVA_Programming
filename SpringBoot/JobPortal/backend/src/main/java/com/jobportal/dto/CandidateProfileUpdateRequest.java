package com.jobportal.dto;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CandidateProfileUpdateRequest {

    private String phone;

    private String location;

    private String preferredJobRole;

    private String summary;   private String profilePhoto;

    private List<SkillRequest> skills;

    private List<EducationRequest> educations;

    private List<ExperienceRequest> experiences;

    private List<CertificationRequest> certifications;

    private List<ProjectRequest> projects;
}