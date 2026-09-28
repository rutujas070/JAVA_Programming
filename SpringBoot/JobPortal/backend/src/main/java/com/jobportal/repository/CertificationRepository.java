package com.jobportal.repository;
import com.jobportal.entity.*; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface CertificationRepository extends JpaRepository<Certification,Long> { List<Certification> findByCandidateProfile(CandidateProfile p); }
