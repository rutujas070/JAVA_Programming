package com.jobportal.repository;

import com.jobportal.entity.CandidatePreference;
import com.jobportal.entity.CandidateProfile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CandidatePreferenceRepository
        extends JpaRepository<CandidatePreference, Long> {

    Optional<CandidatePreference> findByCandidateProfile(
            CandidateProfile candidateProfile
    );
}