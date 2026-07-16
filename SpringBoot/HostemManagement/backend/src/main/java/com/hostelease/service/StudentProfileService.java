package com.hostelease.service;

import com.hostelease.entity.StudentProfile;
import com.hostelease.entity.User;
import com.hostelease.repository.StudentProfileRepository;
import com.hostelease.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class StudentProfileService {

    private final UserRepository userRepository;
    private final StudentProfileRepository studentProfileRepository;

    public void savePersonalInfo(Long userId, StudentProfile request) {

        StudentProfile profile = studentProfileRepository
                .findByUserId(userId)
                .orElse(new StudentProfile());

        profile.setUserId(userId);
        profile.setBirthDate(request.getBirthDate());
        profile.setAge(request.getAge());
        profile.setBloodGroup(request.getBloodGroup());
        profile.setGender(request.getGender());
        profile.setAddress(request.getAddress());

        studentProfileRepository.save(profile);
    }

    public void saveMedicalInfo(Long userId, StudentProfile request) {

        StudentProfile profile = studentProfileRepository
                .findByUserId(userId)
                .orElse(new StudentProfile());

        profile.setUserId(userId);

        profile.setHealthIssues(request.getHealthIssues());
        profile.setCurrentTreatment(request.getCurrentTreatment());
        profile.setBirthmark(request.getBirthmark());
        profile.setMedicalCertificate(request.getMedicalCertificate());

        studentProfileRepository.save(profile);
    }

    public void saveEducationalInfo(Long userId, StudentProfile request) {

        StudentProfile profile = studentProfileRepository
                .findByUserId(userId)
                .orElse(new StudentProfile());

        profile.setUserId(userId);

        profile.setCollegeName(request.getCollegeName());
        profile.setStudentId(request.getStudentId());
        profile.setStream(request.getStream());
        profile.setUniversityName(request.getUniversityName());
        profile.setCollegeAddress(request.getCollegeAddress());
        profile.setYearOfStudy(request.getYearOfStudy());

        studentProfileRepository.save(profile);
    }

    public void saveParentInfo(Long userId, StudentProfile request) {

        StudentProfile profile = studentProfileRepository
                .findByUserId(userId)
                .orElse(new StudentProfile());

        profile.setUserId(userId);

        profile.setParentName(request.getParentName());
        profile.setParentEmail(request.getParentEmail());
        profile.setParentPhone(request.getParentPhone());
        profile.setWhatsappNumber(request.getWhatsappNumber());
        profile.setParentAddress(request.getParentAddress());

        studentProfileRepository.save(profile);

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        /*
         * DON'T SET TRUE HERE
         *
         * Rector approval will decide this later.
         *
         * user.setRegistrationCompleted(true);
         */

        userRepository.save(user);
    }

    public StudentProfile getProfile(Long userId) {

        return studentProfileRepository
                .findByUserId(userId)
                .orElseThrow(() ->
                        new RuntimeException("Profile not found"));
    }
}