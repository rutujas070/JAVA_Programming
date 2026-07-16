package com.hostelease.service;
import com.hostelease.entity.Notification;
import com.hostelease.entity.StudentIssue;
import com.hostelease.repository.StudentIssueRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
@Service
@RequiredArgsConstructor
public class IssueService {

    private final StudentIssueRepository issueRepo;
    private final NotificationService notificationService;
    public StudentIssue createIssue(
            StudentIssue issue) {
        notificationService.createNotification(
                new Notification(
                        "Issue Posted",
                        "Your Issue is Send To Admin Successfully",
                        "STUDENT",
                        LocalDateTime.now().toString()
                )
        );
        notificationService.createNotification(
                new Notification(
                        "Issue Posted",
                        "Kindly Resolve",
                        "RECTOR",
                        LocalDateTime.now().toString()
                )
        );

        return issueRepo.save(issue);
    }

    public List<StudentIssue> getAllIssues() {

        return issueRepo.findAll();
    }

    public void respondIssue(
            Long issueId,
            String days,
            String reason,String status) {

        StudentIssue issue =
                issueRepo.findById(issueId)
                        .orElseThrow();

        issue.setResolutionDays(days);
        issue.setDelayReason(reason);
        issue.setStatus(status);

        issueRepo.save(issue);
    }

}
