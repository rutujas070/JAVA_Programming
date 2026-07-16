package com.hostelease.controller;
import com.hostelease.entity.StudentIssue;
import com.hostelease.service.IssueService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequestMapping("/api/issues")
@RequiredArgsConstructor
public class IssueController {

    private final IssueService issueService;

    @PostMapping
    public StudentIssue createIssue(
            @RequestBody StudentIssue issue) {

        return issueService.createIssue(issue);
    }

    @GetMapping
    public List<StudentIssue> getAllIssues() {

        return issueService.getAllIssues();
    }

//    @PutMapping("/{id}")
//    public String respondIssue(
//            @PathVariable Long id,
//            @RequestParam String days,
//            @RequestParam String reason) {
//
//        issueService.respondIssue(
//                id,
//                days,
//                reason
//        );
//
//        return "Issue Updated";
//    }

    @PutMapping("/{id}")
    public String respondIssue(
            @PathVariable Long id,
            @RequestParam String days,
            @RequestParam String reason,
            @RequestParam String status) {

        issueService.respondIssue(id, days, reason, status);

        return "Issue Updated";
    }
    // NEW API

}
