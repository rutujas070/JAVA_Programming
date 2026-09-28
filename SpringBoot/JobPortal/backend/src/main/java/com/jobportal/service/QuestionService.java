package com.jobportal.service;
import com.jobportal.entity.*; import com.jobportal.repository.*; import com.jobportal.dto.QuestionRequest; import org.springframework.stereotype.Service; import java.util.*;
@Service public class QuestionService {
 private final QuestionRepository repo; public QuestionService(QuestionRepository r){repo=r;}
 public List<Question> find(String category,String difficulty){if(category!=null&&!category.isBlank()&&difficulty!=null&&!difficulty.isBlank())return repo.findByCategoryIgnoreCaseAndDifficultyIgnoreCase(category,difficulty);if(category!=null&&!category.isBlank())return repo.findByCategoryIgnoreCase(category);return repo.findAll();}
 public Question save(QuestionRequest r){Question q=new Question();q.setCategory(r.getCategory());q.setTopic(r.getTopic());q.setDifficulty(r.getDifficulty());q.setQuestionText(r.getQuestionText());q.setAnswer(r.getAnswer());q.setMarks(r.getMarks()==null?10:r.getMarks());return repo.save(q);}
 public void delete(Long id){repo.deleteById(id);}
}
