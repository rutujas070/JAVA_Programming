package com.jobportal.service;
import com.jobportal.entity.*; import com.jobportal.repository.*; import com.jobportal.dto.NotificationRequest; import org.springframework.stereotype.Service; import java.util.*; import org.springframework.security.core.context.SecurityContextHolder;
@Service public class NotificationService {
 private final NotificationRepository repo; private final UserRepository users; public NotificationService(NotificationRepository r,UserRepository u){repo=r;users=u;}
 private User me(){return users.findByEmail(SecurityContextHolder.getContext().getAuthentication().getName()).orElseThrow();}
 public List<Notification> mine(){return repo.findByUserOrderByCreatedAtDesc(me());}
 public Notification read(Long id){Notification n=repo.findById(id).orElseThrow();if(!n.getUser().getId().equals(me().getId()))throw new RuntimeException("Not yours");n.setReadFlag(true);return repo.save(n);}
 public Notification create(NotificationRequest r){Notification n=new Notification();n.setUser(users.findById(r.getUserId()).orElseThrow());n.setTitle(r.getTitle());n.setMessage(r.getMessage());return repo.save(n);}
}
