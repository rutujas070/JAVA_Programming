package com.jobportal.service;
import com.jobportal.entity.*; import com.jobportal.repository.*; import com.jobportal.dto.TestAttemptRequest; import org.springframework.stereotype.Service; import java.util.*; import org.springframework.security.core.context.SecurityContextHolder;
@Service public class TestService {
 private final TestAttemptRepository repo; private final UserRepository users; public TestService(TestAttemptRepository r,UserRepository u){repo=r;users=u;}
 private User me(){return users.findByEmail(SecurityContextHolder.getContext().getAuthentication().getName()).orElseThrow();}
 public TestAttempt save(TestAttemptRequest r){TestAttempt t=new TestAttempt();t.setCandidate(me());t.setCategory(r.getCategory());t.setLevel(r.getLevel());t.setScore(r.getScore());t.setTotalMarks(r.getTotalMarks());t.setDurationMinutes(r.getDurationMinutes());return repo.save(t);}
 public List<TestAttempt> mine(){return repo.findByCandidateOrderByCompletedAtDesc(me());}
}
