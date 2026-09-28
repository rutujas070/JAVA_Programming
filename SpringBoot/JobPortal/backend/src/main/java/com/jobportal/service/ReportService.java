package com.jobportal.service;
import com.jobportal.entity.*; import com.jobportal.repository.*; import com.jobportal.dto.ReportRequest; import org.springframework.stereotype.Service; import java.util.*; import org.springframework.security.core.context.SecurityContextHolder;
@Service public class ReportService {
 private final JobReportRepository repo; private final JobRepository jobs; private final UserRepository users; public ReportService(JobReportRepository r,JobRepository j,UserRepository u){repo=r;jobs=j;users=u;}
 private User me(){return users.findByEmail(SecurityContextHolder.getContext().getAuthentication().getName()).orElseThrow();}
 public JobReport report(ReportRequest r){JobReport x=new JobReport();x.setJob(jobs.findById(r.getJobId()).orElseThrow());x.setReportedBy(me());x.setReason(r.getReason());return repo.save(x);}
 public List<JobReport> all(){return repo.findAll();} public JobReport update(Long id,String status){JobReport x=repo.findById(id).orElseThrow();x.setStatus(status);return repo.save(x);}
}
