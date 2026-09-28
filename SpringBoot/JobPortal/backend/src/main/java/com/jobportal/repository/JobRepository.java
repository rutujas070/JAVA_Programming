package com.jobportal.repository;
import com.jobportal.entity.*; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface JobRepository extends JpaRepository<Job,Long> { List<Job> findByRecruiter(User recruiter); List<Job> findByStatus(String status); List<Job> findByTitleContainingIgnoreCaseOrSkillsContainingIgnoreCase(String title,String skills); }
