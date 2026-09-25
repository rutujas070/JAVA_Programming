package com.jobportal.service;

import com.jobportal.dto.*;
import com.jobportal.entity.*;
import com.jobportal.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CandidateProfileService {

    private final CandidateProfileRepository profileRepository;
    private final CandidatePreferenceRepository preferenceRepository;

    @Transactional
    public CandidateProfileResponse createOrUpdateProfile(
            Long userId,
            String email,
            CandidateProfileUpdateRequest request
    ) {

        CandidateProfile profile =
                profileRepository.findByUserId(userId)
                        .orElseGet(() ->
                                CandidateProfile.builder()
                                        .userId(userId)
                                        .email(email)
                                        .build()
                        );

        profile.setEmail(email);
        profile.setPhone(request.getPhone());
        profile.setLocation(request.getLocation());
        profile.setPreferredJobRole(request.getPreferredJobRole());
        profile.setSummary(request.getSummary());

        /*
         * Clear old child records.
         */
        profile.getSkills().clear();
        profile.getEducations().clear();
        profile.getExperiences().clear();
        profile.getCertifications().clear();
        profile.getProjects().clear();

        /*
         * Skills
         */
        if (request.getSkills() != null) {

            for (SkillRequest skillRequest : request.getSkills()) {

                Skill skill = Skill.builder()
                        .name(skillRequest.getName())
                        .candidateProfile(profile)
                        .build();

                profile.getSkills().add(skill);
            }
        }

        /*
         * Education
         */
        if (request.getEducations() != null) {

            for (EducationRequest educationRequest
                    : request.getEducations()) {

                Education education = Education.builder()
                        .degreeType(educationRequest.getDegreeType())
                        .branch(educationRequest.getBranch())
                        .collegeName(educationRequest.getCollegeName())
                        .startYear(educationRequest.getStartYear())
                        .endYear(educationRequest.getEndYear())
                        .candidateProfile(profile)
                        .build();

                profile.getEducations().add(education);
            }
        }

        /*
         * Experience
         */
        if (request.getExperiences() != null) {

            for (ExperienceRequest experienceRequest
                    : request.getExperiences()) {

                Experience experience = Experience.builder()
                        .description(experienceRequest.getDescription())
                        .candidateProfile(profile)
                        .build();

                profile.getExperiences().add(experience);
            }
        }

        /*
         * Certifications
         */
        if (request.getCertifications() != null) {

            for (CertificationRequest certificationRequest
                    : request.getCertifications()) {

                Certification certification = Certification.builder()
                        .title(certificationRequest.getTitle())
                        .completionYear(
                                certificationRequest.getCompletionYear()
                        )
                        .candidateProfile(profile)
                        .build();

                profile.getCertifications().add(certification);
            }
        }

        /*
         * Projects
         */
        if (request.getProjects() != null) {

            for (ProjectRequest projectRequest
                    : request.getProjects()) {

                Project project = Project.builder()
                        .title(projectRequest.getTitle())
                        .summary(projectRequest.getSummary())
                        .candidateProfile(profile)
                        .build();

                profile.getProjects().add(project);
            }
        }

        /*
         * Candidate preference
         */
        CandidatePreference preference =
                preferenceRepository
                        .findByCandidateProfileId(profile.getId())
                        .orElse(
                                CandidatePreference.builder()
                                        .candidateProfile(profile)
                                        .build()
                        );

        preference.setPreferredJobRole(
                request.getPreferredJobRole()
        );

        preference.setLocation(
                request.getLocation()
        );

        profile.setPreference(preference);

        CandidateProfile saved =
                profileRepository.save(profile);

        return convertToResponse(saved);
    }


    @Transactional(readOnly = true)
    public CandidateProfileResponse getProfile(Long userId) {

        CandidateProfile profile =
                profileRepository.findByUserId(userId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Candidate profile not found"
                                )
                        );

        return convertToResponse(profile);
    }


    private CandidateProfileResponse convertToResponse(
            CandidateProfile profile
    ) {

        return CandidateProfileResponse.builder()

                .id(profile.getId())

                .userId(profile.getUserId())

                .email(profile.getEmail())

                .phone(profile.getPhone())

                .location(profile.getLocation())

                .preferredJobRole(
                        profile.getPreferredJobRole()
                )

                .summary(profile.getSummary())

                .skills(
                        profile.getSkills()
                                .stream()
                                .map(skill ->
                                        new SkillRequest(
                                                skill.getName()
                                        )
                                )
                                .collect(Collectors.toList())
                )

                .educations(
                        profile.getEducations()
                                .stream()
                                .map(education ->
                                        new EducationRequest(
                                                education.getDegreeType(),
                                                education.getBranch(),
                                                education.getCollegeName(),
                                                education.getStartYear(),
                                                education.getEndYear()
                                        )
                                )
                                .collect(Collectors.toList())
                )

                .experiences(
                        profile.getExperiences()
                                .stream()
                                .map(experience ->
                                        new ExperienceRequest(
                                                experience.getDescription()
                                        )
                                )
                                .collect(Collectors.toList())
                )

                .certifications(
                        profile.getCertifications()
                                .stream()
                                .map(certification ->
                                        new CertificationRequest(
                                                certification.getTitle(),
                                                certification.getCompletionYear()
                                        )
                                )
                                .collect(Collectors.toList())
                )

                .projects(
                        profile.getProjects()
                                .stream()
                                .map(project ->
                                        new ProjectRequest(
                                                project.getTitle(),
                                                project.getSummary()
                                        )
                                )
                                .collect(Collectors.toList())
                )

                .build();
    }
}