package com.jobportal.repository;

import com.jobportal.entity.Certification;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CertificationRepository
        extends JpaRepository<Certification, Long> {

    List<Certification> findByCandidateProfileId(Long candidateProfileId);
}