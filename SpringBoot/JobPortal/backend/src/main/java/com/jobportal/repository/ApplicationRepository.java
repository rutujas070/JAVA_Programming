package com.jobportal.repository;
import com.jobportal.entity.*; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface ApplicationRepository extends JpaRepository<Application,Long> { List<Application> findByCandidate(User candidate); List<Application> findByJobRecruiter(User recruiter); List<Application> findByJobId(Long jobId); Optional<Application> findByJobIdAndCandidateId(Long jobId,Long candidateId); }
