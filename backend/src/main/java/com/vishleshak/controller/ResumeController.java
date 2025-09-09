package com.vishleshak.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.http.ResponseEntity;
import java.util.*;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/resumes")
@CrossOrigin(origins = "http://localhost:3000")
public class ResumeController {

    private Map<String, Map<String, Object>> resumeStorage = new HashMap<>();

    @PostMapping("/upload")
    public ResponseEntity<Map<String, Object>> uploadResume(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "candidateEmail", required = false) String candidateEmail) {

        Map<String, Object> response = new HashMap<>();

        try {
            if (file.isEmpty()) {
                response.put("success", false);
                response.put("error", "No file uploaded");
                return ResponseEntity.badRequest().body(response);
            }

            String fileName = file.getOriginalFilename();
            String resumeId = "RESUME_" + System.currentTimeMillis();

            // Store resume metadata
            Map<String, Object> resumeData = new HashMap<>();
            resumeData.put("resumeId", resumeId);
            resumeData.put("fileName", fileName);
            resumeData.put("fileSize", file.getSize());
            resumeData.put("candidateEmail", candidateEmail);
            resumeData.put("uploadedAt", LocalDateTime.now().toString());

            resumeStorage.put(resumeId, resumeData);

            response.put("success", true);
            response.put("message", "Resume uploaded successfully");
            response.put("data", Map.of(
                "resumeId", resumeId,
                "fileName", fileName,
                "uploadedAt", resumeData.get("uploadedAt")
            ));

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            response.put("success", false);
            response.put("error", "Upload failed: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }

    @PostMapping("/apply-with-resume")
    public ResponseEntity<Map<String, Object>> applyWithResume(
            @RequestParam("file") MultipartFile file,
            @RequestParam("jobId") String jobId,
            @RequestParam("candidateEmail") String candidateEmail) {

        Map<String, Object> response = new HashMap<>();

        try {
            // Upload resume first
            ResponseEntity<Map<String, Object>> uploadResponse = uploadResume(file, candidateEmail);

            if (!uploadResponse.getStatusCode().is2xxSuccessful()) {
                return uploadResponse;
            }

            // Create application record
            Map<String, Object> application = new HashMap<>();
            application.put("applicationId", "APP_" + System.currentTimeMillis());
            application.put("jobId", jobId);
            application.put("candidateEmail", candidateEmail);
            application.put("appliedAt", LocalDateTime.now().toString());
            application.put("status", "APPLIED");
            application.put("atsScore", 75 + (int)(Math.random() * 25)); // Demo score

            response.put("success", true);
            response.put("message", "Application submitted successfully");
            response.put("data", application);

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            response.put("success", false);
            response.put("error", "Application failed: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }
}