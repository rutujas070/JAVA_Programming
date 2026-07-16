package com.hostelease.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
@Entity
@Table(name = "leave_requests")
@Getter
@Setter
public class LeaveRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long studentId;

    private String studentName;

    private String roomNumber;

    private String floorNumber;

    private String leaveDate;

    private String returnDate;

    private String reason;

    private String address;

    private String relativeName;

    private String parentContact;

    private String alternateContact;

    private String status = "PENDING";
}