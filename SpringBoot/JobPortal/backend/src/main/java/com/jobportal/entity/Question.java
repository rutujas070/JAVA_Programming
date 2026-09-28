package com.jobportal.entity;
import jakarta.persistence.*; import lombok.*;
@Entity @Getter @Setter @NoArgsConstructor
public class Question {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 private String category; private String topic; private String difficulty;
 @Column(columnDefinition="TEXT") private String questionText;
 @Column(columnDefinition="TEXT") private String answer;
 private Integer marks=10;
}
