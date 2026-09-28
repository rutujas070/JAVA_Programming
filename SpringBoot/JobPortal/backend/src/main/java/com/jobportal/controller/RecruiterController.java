package com.jobportal.controller;
import org.springframework.core.io.Resource;
import org.springframework.core.io.FileSystemResource;
import org.springframework.http.ResponseEntity;
import com.jobportal.dto.*;
import com.jobportal.entity.*;
import com.jobportal.service.*;
import org.springframework.web.bind.annotation.*;

import java.nio.file.Path;
import java.util.*;
@RestController @RequestMapping("/api/recruiter")
public class RecruiterController {
 private final JobService jobs;
 private final ApplicationService apps;
 private final InterviewService interviews;
 private final ResumeService resumes;
 public RecruiterController(JobService j, ApplicationService a, InterviewService i, ResumeService resumes){jobs=j;apps=a;interviews=i;
     this.resumes = resumes;
 }
 @GetMapping("/applicants/{applicationId}/resume")
 public ResponseEntity<Resource> applicantResume(
         @PathVariable Long applicationId) {

  System.out.println("===== RESUME CONTROLLER REACHED =====");
  System.out.println("Application ID = " + applicationId);

  Path path = resumes.recruiterResume(applicationId);

  System.out.println("Resume path = " + path);

  Resource resource = new FileSystemResource(path);

  if (!resource.exists()) {
   throw new RuntimeException("Resume file not found");
  }

  return ResponseEntity.ok()
          .header(
                  "Content-Disposition",
                  "inline; filename=\"" +
                          path.getFileName() +
                          "\""
          )
          .header("Content-Type", "application/pdf")
          .body(resource);
 }
 @GetMapping("/applicants/{applicationId}/profile")
 public Map<String, Object> applicantProfile(
         @PathVariable Long applicationId) {

  return apps.recruiterCandidateProfile(applicationId);
 }
 @GetMapping("/dashboard") public Map<String,Object> dashboard(){List<Job> js=jobs.mine();List<Application> as=apps.recruiter();return Map.of("totalJobs",js.size(),"activeJobs",js.stream().filter(x->"ACTIVE".equalsIgnoreCase(x.getStatus())).count(),"totalApplicants",as.size(),"shortlisted",as.stream().filter(x->"SHORTLISTED".equalsIgnoreCase(x.getStatus())).count());}
 @GetMapping("/jobs") public List<Job> jobs(){return jobs.mine();} @PostMapping("/jobs") public Job create(@RequestBody JobRequest r){return jobs.create(r);} @PutMapping("/jobs/{id}") public Job update(@PathVariable Long id,@RequestBody JobRequest r){return jobs.update(id,r);} @DeleteMapping("/jobs/{id}") public void delete(@PathVariable Long id){jobs.delete(id);}
 @GetMapping("/applicants") public List<Application> applicants(){return apps.recruiter();} @GetMapping("/shortlisted") public List<Application> shortlisted(){return apps.recruiter().stream().filter(a->"SHORTLISTED".equalsIgnoreCase(a.getStatus())).toList();}
 @PatchMapping("/applicants/{id}/status") public Application status(@PathVariable Long id,@RequestParam String status,@RequestParam(required=false) String feedback){return apps.status(id,status,feedback);}
 @GetMapping("/interviews") public List<Interview> interviewList(){return interviews.recruiter();} @PostMapping("/interviews") public Interview createInterview(@RequestBody InterviewRequest r){return interviews.save(r);} @PutMapping("/interviews/{id}") public Interview updateInterview(@PathVariable Long id,@RequestBody InterviewRequest r){return interviews.update(id,r);}
}
