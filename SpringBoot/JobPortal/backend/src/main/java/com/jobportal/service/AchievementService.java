package com.jobportal.service;
import com.jobportal.entity.*; import com.jobportal.repository.*; import org.springframework.stereotype.Service; import java.util.*; import org.springframework.security.core.context.SecurityContextHolder;
@Service public class AchievementService {
 private final AchievementRepository repo; private final UserRepository users; public AchievementService(AchievementRepository r,UserRepository u){repo=r;users=u;}
 private User me(){return users.findByEmail(SecurityContextHolder.getContext().getAuthentication().getName()).orElseThrow();}
 public List<Achievement> mine(){return repo.findByCandidateOrderByUnlockedAtDesc(me());}
 public Achievement create(Long candidateId,String title,String description,Integer points){Achievement a=new Achievement();a.setCandidate(users.findById(candidateId).orElseThrow());a.setTitle(title);a.setDescription(description);a.setPoints(points);return repo.save(a);}
}
