package com.jobportal.service;
import com.jobportal.entity.*; import com.jobportal.repository.*; import com.jobportal.dto.InterviewRequest; import org.springframework.stereotype.Service; import java.util.*; import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.transaction.annotation.Transactional;

@Service public class InterviewService {
 private final InterviewRepository repo; private final ApplicationRepository apps; private final UserRepository users;
 public InterviewService(InterviewRepository r,ApplicationRepository a,UserRepository u){repo=r;apps=a;users=u;}
 private User me(){return users.findByEmail(SecurityContextHolder.getContext().getAuthentication().getName()).orElseThrow();}
// public Interview save(InterviewRequest r){Application a=apps.findById(r.getApplicationId()).orElseThrow();if(!a.getJob().getRecruiter().getId().equals(me().getId()))throw new RuntimeException("Not owner");Interview i=new Interview();i.setApplication(a);i.setScheduledAt(r.getScheduledAt());i.setInterviewType(r.getInterviewType());i.setStatus(r.getStatus()==null?"SCHEDULED":r.getStatus());i.setFeedback(r.getFeedback());i.setScore(r.getScore());return repo.save(i);}
//
@Transactional
public Interview save(InterviewRequest r) {

 Application a = apps.findById(r.getApplicationId())
         .orElseThrow(() -> new RuntimeException("Application not found"));

 if (!a.getJob().getRecruiter().getId().equals(me().getId())) {
  throw new RuntimeException("Not owner");
 }

 // Create interview
 Interview i = new Interview();

 i.setApplication(a);
 i.setScheduledAt(r.getScheduledAt());
 i.setInterviewType(r.getInterviewType());
 i.setStatus(
         r.getStatus() == null
                 ? "SCHEDULED"
                 : r.getStatus()
 );
 i.setFeedback(r.getFeedback());
 i.setScore(r.getScore());

 // IMPORTANT:
 // Scheduling an interview means candidate is selected
 a.setStatus("SELECTED");

 apps.save(a);

 return repo.save(i);
}
//public Interview update(Long id,InterviewRequest r){Interview i=repo.findById(id).orElseThrow();if(!i.getApplication().getJob().getRecruiter().getId().equals(me().getId()))throw new RuntimeException("Not owner");i.setScheduledAt(r.getScheduledAt());i.setInterviewType(r.getInterviewType());i.setStatus(r.getStatus());i.setFeedback(r.getFeedback());i.setScore(r.getScore());return repo.save(i);}
//

 @Transactional
 public Interview update(Long id, InterviewRequest r) {

  Interview i = repo.findById(id)
          .orElseThrow(() -> new RuntimeException("Interview not found"));

  if (!i.getApplication()
          .getJob()
          .getRecruiter()
          .getId()
          .equals(me().getId())) {

   throw new RuntimeException("Not owner");
  }

  i.setScheduledAt(r.getScheduledAt());
  i.setInterviewType(r.getInterviewType());
  i.setStatus(r.getStatus());
  i.setFeedback(r.getFeedback());
  i.setScore(r.getScore());

  // Keep Application status synchronized
  if ("SELECTED".equalsIgnoreCase(r.getStatus())) {
   i.getApplication().setStatus("SELECTED");
   apps.save(i.getApplication());
  }

  return repo.save(i);
 }
public List<Interview> recruiter(){return repo.findByApplicationJobRecruiter(me());} public List<Interview> candidate(){return repo.findByApplicationCandidate(me());}
}
