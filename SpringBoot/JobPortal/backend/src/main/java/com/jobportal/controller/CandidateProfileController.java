//package com.jobportal.controller;
//
//import com.jobportal.dto.CandidateProfileResponse;
//import com.jobportal.dto.CandidateProfileUpdateRequest;
//import com.jobportal.entity.User;
//import com.jobportal.repository.UserRepository;
//import com.jobportal.service.CandidateProfileService;
//
//import lombok.RequiredArgsConstructor;
//
//import org.springframework.http.ResponseEntity;
//import org.springframework.security.access.prepost.PreAuthorize;
//import org.springframework.security.core.Authentication;
//import org.springframework.web.bind.annotation.*;
//
//@RestController
//@RequestMapping("/api/candidate/profile")
//@RequiredArgsConstructor
//@PreAuthorize("hasRole('CANDIDATE')")
//public class CandidateProfileController {
//
//    private final CandidateProfileService profileService;
//
//    private final UserRepository userRepository;
//
//
//    @GetMapping
//    public ResponseEntity<CandidateProfileResponse> getProfile(
//            Authentication authentication
//    ) {
//
//        String email = authentication.getName();
//
//        User user =
//                userRepository.findByEmail(email)
//                        .orElseThrow(() ->
//                                new RuntimeException(
//                                        "User not found"
//                                )
//                        );
//
//        return ResponseEntity.ok(
//                profileService.getProfile(user.getId())
//        );
//    }
//
//
//    @PutMapping
//    public ResponseEntity<CandidateProfileResponse> updateProfile(
//            Authentication authentication,
//            @RequestBody CandidateProfileUpdateRequest request
//    ) {
//
//        String email = authentication.getName();
//
//        User user =
//                userRepository.findByEmail(email)
//                        .orElseThrow(() ->
//                                new RuntimeException(
//                                        "User not found"
//                                )
//                        );
//
//        return ResponseEntity.ok(
//                profileService.createOrUpdateProfile(
//                        user.getId(),
//                        user.getEmail(),
//                        request
//                )
//        );
//    }
//}