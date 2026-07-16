package com.hostelease.service;
import com.hostelease.entity.Notification;
import com.hostelease.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository repo;


    public Notification createNotification(
            Notification notification) {
        notification.setCreatedAt(LocalDateTime.now().toString());
        return repo.save(notification);
    }

    public List<Notification> getAllNotifications() {

        return repo.findAll();
    }
}
