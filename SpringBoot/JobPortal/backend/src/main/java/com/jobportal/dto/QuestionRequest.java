package com.jobportal.dto;
import lombok.Data;
@Data public class QuestionRequest { private String category,topic,difficulty,questionText,answer; private Integer marks; }
