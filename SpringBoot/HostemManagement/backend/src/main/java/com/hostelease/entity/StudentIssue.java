package com.hostelease.entity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
@Entity
@Table(name = "student_issues")
@Getter
@Setter
public class StudentIssue {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long studentId;

    private String studentName;

    private String roomNumber;

    private String floorNumber;

    private String issueDescription;

    private String status = "PENDING";

    private String resolutionDays;

    private String delayReason;
}