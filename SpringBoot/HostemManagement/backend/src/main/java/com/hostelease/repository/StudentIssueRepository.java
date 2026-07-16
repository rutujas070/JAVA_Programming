package com.hostelease.repository;

import com.hostelease.entity.StudentIssue;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentIssueRepository
        extends JpaRepository<StudentIssue, Long> {

    List<StudentIssue> findByStudentId(Long studentId);
}

