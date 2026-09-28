package com.jobportal.repository;
import com.jobportal.entity.*; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface ExperienceRepository extends JpaRepository<Experience,Long> { List<Experience> findByCandidateProfile(CandidateProfile p); }
