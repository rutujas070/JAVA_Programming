package com.jobportal.repository;
import com.jobportal.entity.*; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface SkillRepository extends JpaRepository<Skill,Long> { List<Skill> findByCandidateProfile(CandidateProfile p); }
