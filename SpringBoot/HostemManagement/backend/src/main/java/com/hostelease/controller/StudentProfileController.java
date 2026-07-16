package com.hostelease.controller;

import com.hostelease.entity.StudentProfile;
import com.hostelease.service.StudentProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/api/student")
@RequiredArgsConstructor
public class StudentProfileController {

    private final StudentProfileService studentProfileService;

    @PostMapping("/personal/{userId}")
    public String savePersonal(
            @PathVariable Long userId,
            @RequestBody StudentProfile request) {

        studentProfileService.savePersonalInfo(userId, request);
        return "Personal Saved";
    }

    @PostMapping("/medical/{userId}")
    public String saveMedical(
            @PathVariable Long userId,
            @RequestBody StudentProfile request) {

        studentProfileService.saveMedicalInfo(userId, request);
        return "Medical Saved";
    }

    @PostMapping("/education/{userId}")
    public String saveEducation(
            @PathVariable Long userId,
            @RequestBody StudentProfile request) {

        studentProfileService.saveEducationalInfo(userId, request);
        return "Education Saved";
    }

    @PostMapping("/parent/{userId}")
    public String saveParent(
            @PathVariable Long userId,
            @RequestBody StudentProfile request) {

        studentProfileService.saveParentInfo(userId, request);
        return "Registration Submitted";
    }

    @GetMapping("/{userId}")
    public StudentProfile getProfile(
            @PathVariable Long userId) {

        return studentProfileService.getProfile(userId);
    }
}