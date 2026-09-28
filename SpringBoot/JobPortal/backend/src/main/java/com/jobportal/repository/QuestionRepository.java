package com.jobportal.repository;
import com.jobportal.entity.*; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface QuestionRepository extends JpaRepository<Question,Long> { List<Question> findByCategoryIgnoreCase(String category); List<Question> findByCategoryIgnoreCaseAndDifficultyIgnoreCase(String category,String difficulty); }
