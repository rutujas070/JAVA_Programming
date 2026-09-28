package com.jobportal.service;
import com.jobportal.entity.*;
import com.jobportal.repository.*;
import org.springframework.stereotype.Service;
import java.util.*;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.transaction.annotation.Transactional;

@Service public class ApplicationService {
 private final ApplicationRepository apps;
 private final JobRepository jobs;
 private final UserRepository users;
 private final ApplicationRepository applicationRepository;
 private final CandidateProfileRepository candidateProfileRepository;
 private final SkillRepository skillRepository;
 private final EducationRepository educationRepository;
 private final ExperienceRepository experienceRepository;
 private final CertificationRepository certificationRepository;
 private final ProjectRepository projectRepository;

 @Transactional(readOnly = true)
 public Map<String, Object> recruiterCandidateProfile(Long applicationId) {

  Application application = applicationRepository
          .findById(applicationId)
          .orElseThrow(() ->
                  new RuntimeException("Application not found"));

  User candidate = application.getCandidate();

  CandidateProfile profile = candidateProfileRepository
          .findByUser(candidate)
          .orElseThrow(() ->
                  new RuntimeException("Candidate profile not found"));

  Map<String, Object> result = new HashMap<>();

  result.put("id", profile.getId());

  result.put("name", candidate.getName());
  result.put("email", candidate.getEmail());

  result.put("phone", profile.getPhone());
  result.put("location", profile.getLocation());
  result.put(
          "preferredJobRole",
          profile.getPreferredJobRole()
  );
  result.put("summary", profile.getSummary());
  result.put("profilePhoto", profile.getProfilePhoto());

  result.put(
          "skills",
          skillRepository.findByCandidateProfile(profile)
  );

  result.put(
          "educations",
          educationRepository.findByCandidateProfile(profile)
  );

  result.put(
          "experiences",
          experienceRepository.findByCandidateProfile(profile)
  );

  result.put(
          "certifications",
          certificationRepository.findByCandidateProfile(profile)
  );

  result.put(
          "projects",
          projectRepository.findByCandidateProfile(profile)
  );

  return result;
 }
 public ApplicationService(ApplicationRepository a, JobRepository j, UserRepository u, ApplicationRepository applicationRepository, CandidateProfileRepository candidateProfileRepository, SkillRepository skillRepository, EducationRepository educationRepository, ExperienceRepository experienceRepository, CertificationRepository certificationRepository, ProjectRepository projectRepository){apps=a;jobs=j;users=u;
     this.applicationRepository = applicationRepository;
     this.candidateProfileRepository = candidateProfileRepository;
     this.skillRepository = skillRepository;
     this.educationRepository = educationRepository;
     this.experienceRepository = experienceRepository;
     this.certificationRepository = certificationRepository;
     this.projectRepository = projectRepository;
 }
 private User me(){return users.findByEmail(SecurityContextHolder.getContext().getAuthentication().getName()).orElseThrow();}
 public Application apply(Long jobId){User c=me();Job j=jobs.findById(jobId).orElseThrow();if(apps.findByJobIdAndCandidateId(jobId,c.getId()).isPresent())throw new RuntimeException("Already applied");Application a=new Application();a.setCandidate(c);a.setJob(j);return apps.save(a);}
 public List<Application> mine(){return apps.findByCandidate(me());}
 public List<Application> recruiter(){return apps.findByJobRecruiter(me());}
 public Application status(Long id,String status,String feedback){Application a=apps.findById(id).orElseThrow();if(!a.getJob().getRecruiter().getId().equals(me().getId()))throw new RuntimeException("Not owner");a.setStatus(status);a.setRecruiterFeedback(feedback);return apps.save(a);}
 public Application get(Long id){return apps.findById(id).orElseThrow();}
}
