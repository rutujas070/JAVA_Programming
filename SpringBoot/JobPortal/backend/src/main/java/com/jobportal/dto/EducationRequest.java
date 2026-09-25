package com.jobportal.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class EducationRequest {

    private String degreeType;

    private String branch;

    private String collegeName;

    private Integer startYear;

    private Integer endYear;
}