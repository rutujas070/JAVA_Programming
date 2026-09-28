package com.jobportal.service;
import com.jobportal.entity.*; import com.jobportal.repository.*; import com.jobportal.dto.JobRequest; import org.springframework.stereotype.Service; import java.util.*; import org.springframework.security.core.context.SecurityContextHolder;
@Service public class JobService {
 private final JobRepository jobs; private final UserRepository users;
 public JobService(JobRepository jobs,UserRepository users){this.jobs=jobs;this.users=users;}
 private User me(){return users.findByEmail(SecurityContextHolder.getContext().getAuthentication().getName()).orElseThrow();}
 private Job apply(Job j,JobRequest r){j.setTitle(r.getTitle());j.setDescription(r.getDescription());j.setCompany(r.getCompany());j.setLocation(r.getLocation());j.setSalary(r.getSalary());j.setExperience(r.getExperience());j.setSkills(r.getSkills());j.setJobType(r.getJobType());j.setDeadline(r.getDeadline());if(r.getStatus()!=null)j.setStatus(r.getStatus());return j;}
 public Job create(JobRequest r){Job j=apply(new Job(),r);j.setRecruiter(me());if(j.getStatus()==null)j.setStatus("ACTIVE");return jobs.save(j);}
 public Job update(Long id,JobRequest r){Job j=jobs.findById(id).orElseThrow();if(!j.getRecruiter().getId().equals(me().getId()))throw new RuntimeException("Not owner");return jobs.save(apply(j,r));}
 public void delete(Long id){Job j=jobs.findById(id).orElseThrow();if(!j.getRecruiter().getId().equals(me().getId()))throw new RuntimeException("Not owner");jobs.delete(j);}public void deleteAny(Long id){jobs.deleteById(id);}
 public List<Job> mine(){return jobs.findByRecruiter(me());}
 public List<Job> all(){return jobs.findAll();}
 public List<Job> active(){return jobs.findByStatus("ACTIVE");}
 public List<Job> search(String q){return q==null||q.isBlank()?active():jobs.findByTitleContainingIgnoreCaseOrSkillsContainingIgnoreCase(q,q);}
 public Job get(Long id){return jobs.findById(id).orElseThrow();}
}
