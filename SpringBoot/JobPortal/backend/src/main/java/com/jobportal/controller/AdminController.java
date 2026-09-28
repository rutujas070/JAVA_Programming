package com.jobportal.controller;
import com.jobportal.entity.*; import com.jobportal.service.*; import com.jobportal.dto.*; import org.springframework.web.bind.annotation.*; import java.util.*;
@RestController @RequestMapping("/api/admin")
public class AdminController {
 private final UserService users; private final JobService jobs; private final QuestionService questions; private final ReportService reports; private final AchievementService achievements;
 public AdminController(UserService u,JobService j,QuestionService q,ReportService r,AchievementService a){users=u;jobs=j;questions=q;reports=r;achievements=a;}
 @GetMapping("/dashboard") public Map<String,Object> dashboard(){return Map.of("candidates",users.candidates().size(),"recruiters",users.recruiters().size(),"jobs",jobs.all().size(),"reports",reports.all().size());}
 @GetMapping("/candidates") public List<User> candidates(){return users.candidates();} @GetMapping("/recruiters") public List<User> recruiters(){return users.recruiters();}
 @PatchMapping("/users/{id}/status") public User status(@PathVariable Long id,@RequestParam boolean enabled){return users.setEnabled(id,enabled);} @DeleteMapping("/users/{id}") public void delete(@PathVariable Long id){users.delete(id);}
 @GetMapping("/jobs") public List<Job> jobs(){return jobs.all();} @DeleteMapping("/jobs/{id}") public void deleteJob(@PathVariable Long id){jobs.deleteAny(id);}
 @GetMapping("/questions") public List<Question> questions(@RequestParam(required=false) String category){return questions.find(category,null);} @PostMapping("/questions") public Question addQuestion(@RequestBody QuestionRequest r){return questions.save(r);} @DeleteMapping("/questions/{id}") public void deleteQuestion(@PathVariable Long id){questions.delete(id);}
 @GetMapping("/reports") public List<JobReport> reports(){return reports.all();} @PatchMapping("/reports/{id}") public JobReport reportStatus(@PathVariable Long id,@RequestParam String status){return reports.update(id,status);}
 @PostMapping("/achievements/{candidateId}") public Achievement achievement(@PathVariable Long candidateId,@RequestParam String title,@RequestParam String description,@RequestParam Integer points){return achievements.create(candidateId,title,description,points);}
}
