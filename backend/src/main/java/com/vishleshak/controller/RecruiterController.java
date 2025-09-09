// RecruiterController.java
package com.vishleshak.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.*;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/recruiters")
@CrossOrigin(origins = "http://localhost:3000")
public class RecruiterController {

    @GetMapping("/dashboard/{recruiterId}")
    public ResponseEntity<Map<String, Object>> getRecruiterDashboard(@PathVariable int recruiterId) {
        Map<String, Object> dashboard = new HashMap<>();
        dashboard.put("activeJobs", 5);
        dashboard.put("totalApplications", 47);
        dashboard.put("pendingReviews", 23);
        dashboard.put("scheduledInterviews", 8);
        dashboard.put("aiMatches", 23);
        dashboard.put("averageMatchScore", 85.0);

        return ResponseEntity.ok(dashboard);
    }

    @GetMapping("/candidates/matched/{jobId}")
    public ResponseEntity<List<Map<String, Object>>> getMatchedCandidates(@PathVariable int jobId) {
        List<Map<String, Object>> candidates = Arrays.asList(
            createMatchedCandidate(1, "Anita Sharma", "Senior React Developer", 6, 98, "Available immediately"),
            createMatchedCandidate(2, "Rohan Gupta", "Full Stack Engineer", 4, 94, "Node.js, MongoDB expert"),
            createMatchedCandidate(3, "Priya Kumar", "DevOps Engineer", 5, 91, "AWS, Docker, Kubernetes")
        );

        return ResponseEntity.ok(candidates);
    }

    @PostMapping("/schedule-interview")
    public ResponseEntity<Map<String, Object>> scheduleInterview(@RequestBody Map<String, Object> interviewData) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Interview scheduled successfully");
        response.put("interviewId", "INT" + System.currentTimeMillis());
        response.put("scheduledAt", LocalDateTime.now().toString());

        return ResponseEntity.ok(response);
    }

    private Map<String, Object> createMatchedCandidate(int id, String name, String title, 
                                                      int experience, int matchScore, String notes) {
        Map<String, Object> candidate = new HashMap<>();
        candidate.put("id", id);
        candidate.put("name", name);
        candidate.put("title", title);
        candidate.put("experience", experience);
        candidate.put("matchScore", matchScore);
        candidate.put("notes", notes);
        candidate.put("appliedDate", LocalDateTime.now().minusDays((int)(Math.random() * 10)).toString());

        return candidate;
    }
}