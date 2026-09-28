package com.jobportal.service;

import com.jobportal.dto.CandidateProfileUpdateRequest;
import com.jobportal.dto.CertificationRequest;
import com.jobportal.dto.EducationRequest;
import com.jobportal.dto.ExperienceRequest;
import com.jobportal.dto.PreferenceRequest;
import com.jobportal.dto.ProjectRequest;
import com.jobportal.dto.SkillRequest;

import com.jobportal.entity.CandidatePreference;
import com.jobportal.entity.CandidateProfile;
import com.jobportal.entity.Certification;
import com.jobportal.entity.Education;
import com.jobportal.entity.Experience;
import com.jobportal.entity.Project;
import com.jobportal.entity.Skill;
import com.jobportal.entity.User;

import com.jobportal.repository.CandidatePreferenceRepository;
import com.jobportal.repository.CandidateProfileRepository;
import com.jobportal.repository.CertificationRepository;
import com.jobportal.repository.EducationRepository;
import com.jobportal.repository.ExperienceRepository;
import com.jobportal.repository.ProjectRepository;
import com.jobportal.repository.SkillRepository;
import com.jobportal.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CandidateService {

 private final UserRepository users;
 private final CandidateProfileRepository profiles;
 private final SkillRepository skills;
 private final EducationRepository edu;
 private final ExperienceRepository exp;
 private final CertificationRepository cert;
 private final ProjectRepository projects;
 private final CandidatePreferenceRepository prefs;


 // ============================================================
 // CURRENT LOGGED-IN USER
 // ============================================================

 private User me() {

  String email =
          SecurityContextHolder
                  .getContext()
                  .getAuthentication()
                  .getName();

  return users.findByEmail(email)
          .orElseThrow(() ->
                  new RuntimeException("Logged-in user not found")
          );
 }


 // ============================================================
 // PROFILE
 // ============================================================

 @Transactional
 public CandidateProfile profile() {

  User user = me();

  return profiles.findByUser(user)
          .orElseGet(() -> {

           CandidateProfile profile =
                   CandidateProfile.builder()
                           .user(user)
                           .build();

           return profiles.save(profile);
          });
 }


 // ============================================================
 // UPDATE PROFILE
 // ============================================================

 @Transactional
 public CandidateProfile updateProfile(
         CandidateProfileUpdateRequest request
 ) {

  CandidateProfile profile = profile();

  if (request.getPhone() != null) {
   profile.setPhone(request.getPhone());
  }

  if (request.getLocation() != null) {
   profile.setLocation(request.getLocation());
  }

  if (request.getPreferredJobRole() != null) {
   profile.setPreferredJobRole(
           request.getPreferredJobRole()
   );
  }

  if (request.getSummary() != null) {
   profile.setSummary(
           request.getSummary()
   );
  }

  if (request.getProfilePhoto() != null) {
   profile.setProfilePhoto(
           request.getProfilePhoto()
   );
  }

  return profiles.save(profile);
 }


 // ============================================================
 // SKILLS
 // ============================================================

 @Transactional
 public Skill addSkill(SkillRequest request) {

  CandidateProfile profile = profile();

  Skill skill = Skill.builder()
          .candidateProfile(profile)
          .name(request.getName())
          .build();

  return skills.save(skill);
 }


 @Transactional(readOnly = true)
 public List<Skill> skills() {

  return skills.findByCandidateProfile(profile());
 }


 @Transactional
 public void delSkill(Long id) {

  skills.deleteById(id);
 }


 // ============================================================
 // EDUCATION
 // ============================================================

 @Transactional
 public Education addEducation(
         EducationRequest request
 ) {

  CandidateProfile profile = profile();

  Education education = Education.builder()
          .candidateProfile(profile)
          .degreeType(request.getDegreeType())
          .branch(request.getBranch())
          .collegeName(request.getCollegeName())
          .startYear(request.getStartYear())
          .endYear(request.getEndYear())
          .build();

  return edu.save(education);
 }


 @Transactional(readOnly = true)
 public List<Education> education() {

  return edu.findByCandidateProfile(profile());
 }


 // ============================================================
 // EXPERIENCE
 // ============================================================

 @Transactional
 public Experience addExperience(
         ExperienceRequest request
 ) {

  CandidateProfile profile = profile();

  Experience experience = Experience.builder()
          .candidateProfile(profile)
          .description(request.getDescription())
          .build();

  return exp.save(experience);
 }


 @Transactional(readOnly = true)
 public List<Experience> experience() {

  return exp.findByCandidateProfile(profile());
 }


 // ============================================================
 // CERTIFICATIONS
 // ============================================================

 @Transactional
 public Certification addCertification(
         CertificationRequest request
 ) {

  CandidateProfile profile = profile();

  Certification certification =
          Certification.builder()
                  .candidateProfile(profile)
                  .title(request.getTitle())
                  .completionYear(
                          request.getCompletionYear()
                  )
                  .build();

  return cert.save(certification);
 }


 @Transactional(readOnly = true)
 public List<Certification> certifications() {

  return cert.findByCandidateProfile(profile());
 }


 // ============================================================
 // PROJECTS
 // ============================================================

 @Transactional
 public Project addProject(
         ProjectRequest request
 ) {

  CandidateProfile profile = profile();

  Project project = Project.builder()
          .candidateProfile(profile)
          .title(request.getTitle())
          .summary(request.getSummary())
          .build();

  return projects.save(project);
 }


 @Transactional(readOnly = true)
 public List<Project> projects() {

  return projects.findByCandidateProfile(profile());
 }


 // ============================================================
 // PREFERENCE
 // ============================================================

 @Transactional
 public CandidatePreference preference() {

  CandidateProfile candidateProfile = profile();

  return prefs.findByCandidateProfile(candidateProfile)
          .orElseGet(() ->
                  prefs.save(
                          CandidatePreference.builder()
                                  .candidateProfile(candidateProfile)
                                  .build()
                  )
          );
 }

 // ============================================================
 // SAVE PREFERENCE
 // ============================================================

 @Transactional
 public CandidatePreference savePreference(PreferenceRequest request) {

  CandidatePreference preference = preference();

  if (request.getPreferredJobRole() != null) {
   preference.setPreferredJobRole(
           request.getPreferredJobRole()
   );
  }

  if (request.getLocation() != null) {
   preference.setLocation(
           request.getLocation()
   );
  }

  if (request.getJobType() != null) {
   preference.setJobType(
           request.getJobType()
   );
  }

  return prefs.save(preference);
 }
}