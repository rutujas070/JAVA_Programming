package com.hostelease.controller;
import com.hostelease.entity.LeaveRequest;
import com.hostelease.service.LeaveService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequestMapping("/api/leave")
@RequiredArgsConstructor
public class LeaveController {

    private final LeaveService leaveService;

    @PostMapping("/apply")
    public LeaveRequest applyLeave(
            @RequestBody LeaveRequest leaveRequest) {

        return leaveService.applyLeave(
                leaveRequest
        );
    }

    @GetMapping("/pending")
    public List<LeaveRequest> pendingLeaves() {

        return leaveService.getAllPendingLeaves();
    }

    @PutMapping("/approve/{id}")
    public String approve(
            @PathVariable Long id) {

        leaveService.approveLeave(id);

        return "Leave Approved";
    }

    @PutMapping("/reject/{id}")
    public String reject(
            @PathVariable Long id) {

        leaveService.rejectLeave(id);

        return "Leave Rejected";
    }
}