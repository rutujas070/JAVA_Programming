package com.jobportal.dto;
import lombok.Data; import java.time.LocalDate;
@Data public class JobRequest { private String title,description,company,location,salary,experience,skills,jobType,status; private LocalDate deadline; }
