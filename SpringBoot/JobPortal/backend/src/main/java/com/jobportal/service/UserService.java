package com.jobportal.service;
import com.jobportal.entity.*; import com.jobportal.repository.UserRepository; import org.springframework.stereotype.Service; import java.util.*;
@Service public class UserService {
 private final UserRepository repo; public UserService(UserRepository repo){this.repo=repo;}
 public List<User> candidates(){return repo.findByRole(Role.CANDIDATE);}
 public List<User> recruiters(){return repo.findByRole(Role.RECRUITER);}
 public User get(Long id){return repo.findById(id).orElseThrow(()->new RuntimeException("User not found"));}
 public User setEnabled(Long id,boolean enabled){User u=get(id);u.setEnabled(enabled);return repo.save(u);}
 public void delete(Long id){repo.deleteById(id);}
}
