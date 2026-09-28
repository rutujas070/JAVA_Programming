package com.jobportal.repository;
import com.jobportal.entity.*; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface ResumeRepository extends JpaRepository<Resume,Long> {
    List<Resume> findByCandidate(User candidate);

    Optional<Resume> findByCandidateAndPrimaryResume(
            User candidate,
            boolean primaryResume
    );
}
