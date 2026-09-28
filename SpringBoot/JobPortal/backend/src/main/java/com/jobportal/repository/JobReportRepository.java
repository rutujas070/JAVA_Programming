package com.jobportal.repository;
import com.jobportal.entity.*; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface JobReportRepository extends JpaRepository<JobReport,Long> { List<JobReport> findByStatus(String status); }
