//package com.jobportal.service;
//
//import com.jobportal.dto.*;
//import com.jobportal.entity.*;
//import com.jobportal.repository.*;
//import lombok.RequiredArgsConstructor;
//import org.springframework.stereotype.Service;
//import org.springframework.transaction.annotation.Transactional;
//
//import java.util.List;
//import java.util.stream.Collectors;
//
//@Service
//@RequiredArgsConstructor
//public class CandidateProfileService {
//
//    private final CandidateProfileRepository profileRepository;
//    private final CandidatePreferenceRepository preferenceRepository;
//    private final UserRepository userRepository;
//
//    // ============================================================
//    // CREATE / UPDATE PROFILE
//    // ============================================================
//
//    @Transactional
//    public CandidateProfileResponse createOrUpdateProfile(
//            Long userId,
//            CandidateProfileUpdateRequest request
//    ) {
//
//        User user = userRepository.findById(userId)
//                .orElseThrow(() ->
//                        new RuntimeException("User not found")
//                );
//
//        CandidateProfile profile =
//                profileRepository.findByUserId(userId)
//                        .orElseGet(() ->
//                                CandidateProfile.builder()
//                                        .user(user)
//                                        .build()
//                        );
//
//        // Make sure user is attached
//        profile.setUser(user);
//
//        // ========================================================
//        // BASIC PROFILE INFORMATION
//        // ========================================================
//
//        if (request.getPhone() != null) {
//            profile.setPhone(request.getPhone());
//        }
//
//        if (request.getLocation() != null) {
//            profile.setLocation(request.getLocation());
//        }
//
//        if (request.getPreferredJobRole() != null) {
//            profile.setPreferredJobRole(
//                    request.getPreferredJobRole()
//            );
//        }
//
//        if (request.getSummary() != null) {
//            profile.setSummary(request.getSummary());
//        }
//
//        // ========================================================
//        // SKILLS
//        // ========================================================
//
//        if (request.getSkills() != null) {
//
//            if (profile.getSkills() == null) {
//                profile.setSkills(new java.util.ArrayList<>());
//            }
//
//            profile.getSkills().clear();
//
//            for (SkillRequest skillRequest : request.getSkills()) {
//
//                if (skillRequest.getName() == null ||
//                        skillRequest.getName().trim().isEmpty()) {
//                    continue;
//                }
//
//                Skill skill = Skill.builder()
//                        .name(skillRequest.getName())
//                        .candidateProfile(profile)
//                        .build();
//
//                profile.getSkills().add(skill);
//            }
//        }
//
//        // ========================================================
//        // EDUCATION
//        // ========================================================
//
//        if (request.getEducations() != null) {
//
//            if (profile.getEducations() == null) {
//                profile.setEducations(new java.util.ArrayList<>());
//            }
//
//            profile.getEducations().clear();
//
//            for (EducationRequest educationRequest
//                    : request.getEducations()) {
//
//                Education education = Education.builder()
//                        .degreeType(
//                                educationRequest.getDegreeType()
//                        )
//                        .branch(
//                                educationRequest.getBranch()
//                        )
//                        .collegeName(
//                                educationRequest.getCollegeName()
//                        )
//                        .startYear(
//                                educationRequest.getStartYear()
//                        )
//                        .endYear(
//                                educationRequest.getEndYear()
//                        )
//                        .candidateProfile(profile)
//                        .build();
//
//                profile.getEducations().add(education);
//            }
//        }
//
//        // ========================================================
//        // EXPERIENCE
//        // ========================================================
//
//        if (request.getExperiences() != null) {
//
//            if (profile.getExperiences() == null) {
//                profile.setExperiences(new java.util.ArrayList<>());
//            }
//
//            profile.getExperiences().clear();
//
//            for (ExperienceRequest experienceRequest
//                    : request.getExperiences()) {
//
//                Experience experience = Experience.builder()
//                        .description(
//                                experienceRequest.getDescription()
//                        )
//                        .candidateProfile(profile)
//                        .build();
//
//                profile.getExperiences().add(experience);
//            }
//        }
//
//        // ========================================================
//        // CERTIFICATIONS
//        // ========================================================
//
//        if (request.getCertifications() != null) {
//
//            if (profile.getCertifications() == null) {
//                profile.setCertifications(
//                        new java.util.ArrayList<>()
//                );
//            }
//
//            profile.getCertifications().clear();
//
//            for (CertificationRequest certificationRequest
//                    : request.getCertifications()) {
//
//                Certification certification =
//                        Certification.builder()
//                                .title(
//                                        certificationRequest.getTitle()
//                                )
//                                .completionYear(
//                                        certificationRequest
//                                                .getCompletionYear()
//                                )
//                                .candidateProfile(profile)
//                                .build();
//
//                profile.getCertifications()
//                        .add(certification);
//            }
//        }
//
//        // ========================================================
//        // PROJECTS
//        // ========================================================
//
//        if (request.getProjects() != null) {
//
//            if (profile.getProjects() == null) {
//                profile.setProjects(new java.util.ArrayList<>());
//            }
//
//            profile.getProjects().clear();
//
//            for (ProjectRequest projectRequest
//                    : request.getProjects()) {
//
//                Project project = Project.builder()
//                        .title(
//                                projectRequest.getTitle()
//                        )
//                        .summary(
//                                projectRequest.getSummary()
//                        )
//                        .candidateProfile(profile)
//                        .build();
//
//                profile.getProjects().add(project);
//            }
//        }
//
//        // ========================================================
//        // SAVE PROFILE FIRST
//        // ========================================================
//
//        CandidateProfile savedProfile =
//                profileRepository.save(profile);
//
//        // ========================================================
//        // CANDIDATE PREFERENCE
//        // ========================================================
//
//        CandidatePreference preference =
//                preferenceRepository
//                        .findByCandidateProfileId(
//                                savedProfile.getId()
//                        )
//                        .orElseGet(() ->
//                                CandidatePreference.builder()
//                                        .candidateProfile(savedProfile)
//                                        .build()
//                        );
//
//        if (request.getPreferredJobRole() != null) {
//            preference.setPreferredJobRole(
//                    request.getPreferredJobRole()
//            );
//        }
//
//        if (request.getLocation() != null) {
//            preference.setLocation(
//                    request.getLocation()
//            );
//        }
//
//        if (request.getJobType() != null) {
//            preference.setJobType(
//                    request.getJobType()
//            );
//        }
//
//        preferenceRepository.save(preference);
//
//        savedProfile.setPreference(preference);
//
//        return convertToResponse(savedProfile);
//    }
//
//    // ============================================================
//    // GET PROFILE
//    // ============================================================
//
//    @Transactional(readOnly = true)
//    public CandidateProfileResponse getProfile(Long userId) {
//
//        CandidateProfile profile =
//                profileRepository.findByUserId(userId)
//                        .orElseThrow(() ->
//                                new RuntimeException(
//                                        "Candidate profile not found"
//                                )
//                        );
//
//        return convertToResponse(profile);
//    }
//
//    // ============================================================
//    // CONVERT ENTITY -> RESPONSE DTO
//    // ============================================================
//
//    private CandidateProfileResponse convertToResponse(
//            CandidateProfile profile
//    ) {
//
//        User user = profile.getUser();
//
//        CandidateProfileResponse.CandidateProfileResponseBuilder
//                responseBuilder =
//                CandidateProfileResponse.builder()
//
//                        .id(profile.getId())
//
//                        .userId(user.getId())
//
//                        .email(user.getEmail())
//
//                        .phone(profile.getPhone())
//
//                        .location(profile.getLocation())
//
//                        .preferredJobRole(
//                                profile.getPreferredJobRole()
//                        )
//
//                        .summary(profile.getSummary());
//
//        // ========================================================
//        // SKILLS
//        // ========================================================
//
//        if (profile.getSkills() != null) {
//
//            responseBuilder.skills(
//                    profile.getSkills()
//                            .stream()
//                            .map(skill ->
//                                    new SkillRequest(
//                                            skill.getName()
//                                    )
//                            )
//                            .collect(Collectors.toList())
//            );
//
//        } else {
//
//            responseBuilder.skills(List.of());
//        }
//
//        // ========================================================
//        // EDUCATION
//        // ========================================================
//
//        if (profile.getEducations() != null) {
//
//            responseBuilder.educations(
//                    profile.getEducations()
//                            .stream()
//                            .map(education ->
//                                    new EducationRequest(
//                                            education.getDegreeType(),
//                                            education.getBranch(),
//                                            education.getCollegeName(),
//                                            education.getStartYear(),
//                                            education.getEndYear()
//                                    )
//                            )
//                            .collect(Collectors.toList())
//            );
//
//        } else {
//
//            responseBuilder.educations(List.of());
//        }
//
//        // ========================================================
//        // EXPERIENCE
//        // ========================================================
//
//        if (profile.getExperiences() != null) {
//
//            responseBuilder.experiences(
//                    profile.getExperiences()
//                            .stream()
//                            .map(experience ->
//                                    new ExperienceRequest(
//                                            experience.getDescription()
//                                    )
//                            )
//                            .collect(Collectors.toList())
//            );
//
//        } else {
//
//            responseBuilder.experiences(List.of());
//        }
//
//        // ========================================================
//        // CERTIFICATIONS
//        // ========================================================
//
//        if (profile.getCertifications() != null) {
//
//            responseBuilder.certifications(
//                    profile.getCertifications()
//                            .stream()
//                            .map(certification ->
//                                    new CertificationRequest(
//                                            certification.getTitle(),
//                                            certification
//                                                    .getCompletionYear()
//                                    )
//                            )
//                            .collect(Collectors.toList())
//            );
//
//        } else {
//
//            responseBuilder.certifications(List.of());
//        }
//
//        // ========================================================
//        // PROJECTS
//        // ========================================================
//
//        if (profile.getProjects() != null) {
//
//            responseBuilder.projects(
//                    profile.getProjects()
//                            .stream()
//                            .map(project ->
//                                    new ProjectRequest(
//                                            project.getTitle(),
//                                            project.getSummary()
//                                    )
//                            )
//                            .collect(Collectors.toList())
//            );
//
//        } else {
//
//            responseBuilder.projects(List.of());
//        }
//
//        return responseBuilder.build();
//    }
//}