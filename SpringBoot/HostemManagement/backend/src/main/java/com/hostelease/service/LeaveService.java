package com.hostelease.service;
import com.hostelease.entity.LeaveRequest;
import com.hostelease.entity.Notification;
import com.hostelease.repository.LeaveRequestRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
@Service
@RequiredArgsConstructor
public class LeaveService {

    private final LeaveRequestRepository leaveRepo;
    private final NotificationService notificationService;

    public LeaveRequest applyLeave(
            LeaveRequest leaveRequest) {

        leaveRequest.setStatus("PENDING");
        notificationService.createNotification(
                new Notification(
                        "Leave Pending",
                        "Your leave request is Pending",
                        "STUDENT",
                        LocalDateTime.now().toString()
                )
        );
        notificationService.createNotification(
                new Notification(
                        "Leave Pending",
                        "Leave request is Pending",
                        "RECTOR",
                        LocalDateTime.now().toString()
                )
        );

        return leaveRepo.save(leaveRequest);
    }

    public List<LeaveRequest> getAllPendingLeaves() {

        return leaveRepo.findByStatus("PENDING");
    }

    public void approveLeave(Long leaveId) {

        LeaveRequest leave =
                leaveRepo.findById(leaveId)
                        .orElseThrow();
        notificationService.createNotification(
                new Notification(
                        "Leave Approved",
                        "Your leave request has been approved",
                        "STUDENT",
                        LocalDateTime.now().toString()
                )
        );
        leave.setStatus("APPROVED");

        leaveRepo.save(leave);
    }

    public void rejectLeave(Long leaveId) {

        LeaveRequest leave =
                leaveRepo.findById(leaveId)
                        .orElseThrow();
        notificationService.createNotification(
                new Notification(
                        "Leave Rejected",
                        "Your leave request has been Rejected",
                        "STUDENT",
                        LocalDateTime.now().toString()
                )
        );

        leave.setStatus("REJECTED");

        leaveRepo.save(leave);
    }
}