package com.jobportal.repository;
import com.jobportal.entity.*; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface TestAttemptRepository extends JpaRepository<TestAttempt,Long> { List<TestAttempt> findByCandidateOrderByCompletedAtDesc(User candidate); }
