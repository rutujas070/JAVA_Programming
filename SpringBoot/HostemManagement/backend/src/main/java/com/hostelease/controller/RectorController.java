package com.hostelease.controller;

import com.hostelease.entity.User;
import com.hostelease.service.RectorService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rector")
@RequiredArgsConstructor
public class RectorController {

    private final RectorService rectorService;

    @GetMapping("/pending-students")
    public List<User> getPendingStudents() {

        return rectorService.getPendingStudents();
    }

    @PutMapping("/approve/{studentId}")
    public String approveStudent(
            @PathVariable Long studentId) {

        return rectorService.approveStudent(studentId);
    }

    @DeleteMapping("/reject/{studentId}")
    public String rejectStudent(
            @PathVariable Long studentId) {

        return rectorService.rejectStudent(studentId);
    }
}