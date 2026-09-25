package com.jobportal.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {


    @GetMapping("/api/candidate/test")
    public String candidateTest() {

        return "Candidate API working";
    }


    @GetMapping("/api/recruiter/test")
    public String recruiterTest() {

        return "Recruiter API working";
    }


    @GetMapping("/api/admin/test")
    public String adminTest() {

        return "Admin API working";
    }
}