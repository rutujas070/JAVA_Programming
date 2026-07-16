package com.hostelease.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "student_profiles")
@Getter
@Setter
public class StudentProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;

    // Personal
    private String birthDate;
    private Integer age;
    private String bloodGroup;
    private String gender;
    private String address;
    private String studentContact;

    // Medical
    private String healthIssues;
    private String currentTreatment;
    private String birthmark;
    private String medicalCertificate;

    // Educational
    private String collegeName;
    private String studentId;
    private String stream;
    private String universityName;
    private String collegeAddress;
    private String yearOfStudy;

    // Parent
    private String parentName;
    private String parentEmail;
    private String parentPhone;
    private String whatsappNumber;
    private String parentAddress;

    private String roomNumber;
}