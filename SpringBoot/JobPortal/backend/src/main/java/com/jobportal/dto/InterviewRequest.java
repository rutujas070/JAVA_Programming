package com.jobportal.dto;
import lombok.Data; import java.time.LocalDateTime;
@Data public class InterviewRequest { private Long applicationId; private LocalDateTime scheduledAt; private String interviewType,status,feedback; private Integer score; }
