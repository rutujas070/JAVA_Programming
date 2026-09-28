package com.jobportal.repository;
import com.jobportal.entity.*; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface AchievementRepository extends JpaRepository<Achievement,Long> { List<Achievement> findByCandidateOrderByUnlockedAtDesc(User candidate); }
