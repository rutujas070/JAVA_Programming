package com.jobportal.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "candidate_profiles")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CandidateProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /*
     * This is the ID of the user from your existing User table.
     */
    @Column(name = "user_id", nullable = false, unique = true)
    private Long userId;

    @Column(nullable = false)
    private String email;

    private String phone;

    private String location;

    @Column(name = "preferred_job_role")
    private String preferredJobRole;

    @Column(columnDefinition = "TEXT")
    private String summary;

    @OneToMany(
            mappedBy = "candidateProfile",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    @Builder.Default
    private List<Skill> skills = new ArrayList<>();

    @OneToMany(
            mappedBy = "candidateProfile",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    @Builder.Default
    private List<Education> educations = new ArrayList<>();

    @OneToMany(
            mappedBy = "candidateProfile",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    @Builder.Default
    private List<Experience> experiences = new ArrayList<>();

    @OneToMany(
            mappedBy = "candidateProfile",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    @Builder.Default
    private List<Certification> certifications = new ArrayList<>();

    @OneToMany(
            mappedBy = "candidateProfile",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    @Builder.Default
    private List<Project> projects = new ArrayList<>();

    @OneToOne(
            mappedBy = "candidateProfile",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private CandidatePreference preference;
}