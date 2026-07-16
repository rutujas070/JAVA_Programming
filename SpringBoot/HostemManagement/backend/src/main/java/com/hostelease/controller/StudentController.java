package com.hostelease.controller;

import com.hostelease.entity.StudentProfile;
import com.hostelease.service.StudentProfileService;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/student")
@RequiredArgsConstructor
public class StudentController {

    private final StudentProfileService studentProfileService;

    @PostMapping("/stud-personal/{userId}")
    public String savePersonal(
            @PathVariable Long userId,
            @RequestBody StudentProfile profile) {

        studentProfileService.savePersonalInfo(userId, profile);

        return "Personal Info Saved";
    }

    @PostMapping("/stud-medical/{userId}")
    public String saveMedical(
            @PathVariable Long userId,
            @RequestBody StudentProfile profile) {

        studentProfileService.saveMedicalInfo(userId, profile);

        return "Medical Info Saved";
    }

    @PostMapping("/stud-education/{userId}")
    public String saveEducation(
            @PathVariable Long userId,
            @RequestBody StudentProfile profile) {

        studentProfileService.saveEducationalInfo(userId, profile);

        return "Education Info Saved";
    }

    @PostMapping("/stud-parent/{userId}")
    public String saveParent(
            @PathVariable Long userId,
            @RequestBody StudentProfile profile) {

        studentProfileService.saveParentInfo(userId, profile);

        return "Registration Completed";
    }

    @GetMapping("/profile/{userId}")
    public StudentProfile getProfile(
            @PathVariable Long userId) {

        return studentProfileService.getProfile(userId);
    }
}