package com.jobportal.repository;
import com.jobportal.entity.*; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface EducationRepository extends JpaRepository<Education,Long> { List<Education> findByCandidateProfile(CandidateProfile p); }
