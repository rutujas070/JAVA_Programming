package com.jobportal.repository;
import com.jobportal.entity.*; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface InterviewRepository extends JpaRepository<Interview,Long> { List<Interview> findByApplicationJobRecruiter(User recruiter); List<Interview> findByApplicationCandidate(User candidate); }
