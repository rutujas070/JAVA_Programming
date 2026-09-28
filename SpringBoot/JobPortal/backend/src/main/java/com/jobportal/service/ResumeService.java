package com.jobportal.service;
import com.jobportal.entity.*; import com.jobportal.repository.*; import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile; import java.nio.file.*; import java.util.*; import org.springframework.security.core.context.SecurityContextHolder;
@Service public class ResumeService {
 private final ResumeRepository repo;
 private final UserRepository users;
 private final ApplicationRepository applicationRepository;
 private final Path dir=Paths.get("uploads/resumes");
 public ResumeService(ResumeRepository r, UserRepository u, ApplicationRepository applicationRepository){
  repo=r;users=u;
     this.applicationRepository = applicationRepository;
     try{Files.createDirectories(dir);
  }catch(Exception e) {throw new RuntimeException(e);}
 }
 @Transactional(readOnly = true)
 public Path recruiterResume(Long applicationId) {

  Application application = applicationRepository.findById(applicationId)
          .orElseThrow(() ->
                  new RuntimeException("Application not found"));

  User candidate = application.getCandidate();

  Resume resume = repo
          .findByCandidateAndPrimaryResume(candidate, true)
          .orElseThrow(() ->
                  new RuntimeException("Candidate has no primary resume"));

  return Paths.get(resume.getFilePath());
 }
 private User me(){return users.findByEmail(SecurityContextHolder.getContext().getAuthentication().getName()).orElseThrow();}
 public Resume upload(MultipartFile file,boolean primary){try{User u=me();if(file.isEmpty())throw new RuntimeException("File is empty");String name=UUID.randomUUID()+"_"+Path.of(file.getOriginalFilename()==null?"resume":file.getOriginalFilename()).getFileName();Path p=dir.resolve(name);Files.copy(file.getInputStream(),p,StandardCopyOption.REPLACE_EXISTING);if(primary)repo.findByCandidate(u).forEach(x->{x.setPrimaryResume(false);repo.save(x);});Resume r=new Resume();r.setCandidate(u);r.setFileName(file.getOriginalFilename());r.setFilePath(p.toString());r.setPrimaryResume(primary||repo.findByCandidate(u).isEmpty());return repo.save(r);}catch(Exception e){throw new RuntimeException(e);}}
 public List<Resume> mine(){return repo.findByCandidate(me());}
 public Resume primary(Long id){User u=me();Resume r=repo.findById(id).orElseThrow();if(!r.getCandidate().getId().equals(u.getId()))throw new RuntimeException("Not yours");repo.findByCandidate(u).forEach(x->{x.setPrimaryResume(false);repo.save(x);});r.setPrimaryResume(true);return repo.save(r);}
 public Path file(Long id){Resume r=repo.findById(id).orElseThrow();if(!r.getCandidate().getId().equals(me().getId()))throw new RuntimeException("Not yours");return Paths.get(r.getFilePath());}
 public void delete(Long id){Resume r=repo.findById(id).orElseThrow();if(!r.getCandidate().getId().equals(me().getId()))throw new RuntimeException("Not yours");try{Files.deleteIfExists(Paths.get(r.getFilePath()));}catch(Exception ignored){}repo.delete(r);}

}
