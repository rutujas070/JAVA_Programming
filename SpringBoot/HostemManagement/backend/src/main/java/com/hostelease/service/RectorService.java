package com.hostelease.service;

import com.hostelease.entity.Role;
import com.hostelease.entity.User;
import com.hostelease.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RectorService {

    private final UserRepository userRepository;

    public List<User> getPendingStudents() {

        return userRepository
                .findByRoleAndRegistrationCompletedAndApproved(
                        Role.STUDENT,
                        false,
                        false
                );
    }

    public String approveStudent(Long studentId) {

        User student = userRepository.findById(studentId)
                .orElseThrow(() ->
                        new RuntimeException("Student not found"));

        student.setApproved(true);

        userRepository.save(student);

        return "Student Approved Successfully";
    }

    public String rejectStudent(Long studentId) {

        User student = userRepository.findById(studentId)
                .orElseThrow(() ->
                        new RuntimeException("Student not found"));

        userRepository.delete(student);

        return "Student Rejected";
    }
}