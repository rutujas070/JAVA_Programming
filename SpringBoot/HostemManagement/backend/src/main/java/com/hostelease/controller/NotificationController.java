package com.hostelease.controller;


import com.hostelease.entity.Notification;
import com.hostelease.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService service;

    @PostMapping
    public Notification create(
            @RequestBody Notification notification) {

        return service.createNotification(
                notification
        );
    }

    @GetMapping
    public List<Notification> getAll() {

        return service.getAllNotifications();
    }
}