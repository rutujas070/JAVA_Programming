package com.jobportal.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PreferenceRequest {

    private String preferredJobRole;

    private String location;
}