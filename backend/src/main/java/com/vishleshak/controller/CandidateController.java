// Additional backend controllers for enhanced functionality

// CandidateController.java
package com.vishleshak.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.*;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/candidates")
@CrossOrigin(origins = "http://localhost:3000")
public class CandidateController {

    @GetMapping("/profile/{id}")
    public ResponseEntity<Map<String, Object>> getCandidateProfile(@PathVariable int id) {
        Map<String, Object> profile = new HashMap<>();
        profile.put("id", id);
        profile.put("name", "John Doe");
        profile.put("email", "john.doe@email.com");
        profile.put("phone", "+91-9876543210");
        profile.put("location", "Bangalore, India");
        profile.put("experience", 5);
        profile.put("profileScore", 87);
        profile.put("skills", Arrays.asList("JavaScript", "React.js", "Node.js", "MongoDB", "HTML/CSS", "Git"));
        profile.put("education", Arrays.asList(
            Map.of("degree", "B.Tech Computer Science", "college", "XYZ University", "year", 2018)
        ));
        profile.put("experience_details", Arrays.asList(
            Map.of("title", "Frontend Developer", "company", "TechCorp", "duration", "2020-Present"),
            Map.of("title", "Junior Developer", "company", "StartupXYZ", "duration", "2018-2020")
        ));
        profile.put("applications", 12);
        profile.put("profileViews", 156);

        return ResponseEntity.ok(profile);
    }

    @GetMapping("/recommendations/{candidateId}")
    public ResponseEntity<List<Map<String, Object>>> getJobRecommendations(@PathVariable int candidateId) {
        List<Map<String, Object>> recommendations = Arrays.asList(
            createJobRecommendation(1, "Senior Frontend Developer", "TechCorp Solutions", "Bangalore", 
                                  "₹12-18 LPA", 95, Arrays.asList("React.js", "TypeScript", "Redux")),
            createJobRecommendation(2, "Full Stack Engineer", "InnovateTech", "Mumbai", 
                                  "₹10-15 LPA", 92, Arrays.asList("Node.js", "MongoDB", "AWS")),
            createJobRecommendation(3, "React Developer", "StartupHub", "Remote", 
                                  "₹8-12 LPA", 89, Arrays.asList("React", "JavaScript", "CSS3"))
        );

        return ResponseEntity.ok(recommendations);
    }

    @PostMapping("/apply")
    public ResponseEntity<Map<String, Object>> applyForJob(@RequestBody Map<String, Object> applicationData) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Application submitted successfully");
        response.put("applicationId", "APP" + System.currentTimeMillis());
        response.put("appliedAt", LocalDateTime.now().toString());

        return ResponseEntity.ok(response);
    }

    private Map<String, Object> createJobRecommendation(int id, String title, String company, 
                                                       String location, String salary, int matchScore, 
                                                       List<String> skills) {
        Map<String, Object> job = new HashMap<>();
        job.put("id", id);
        job.put("title", title);
        job.put("company", company);
        job.put("location", location);
        job.put("salary", salary);
        job.put("matchScore", matchScore);
        job.put("skills", skills);
        job.put("postedDate", LocalDateTime.now().minusDays((int)(Math.random() * 7)).toString());

        return job;
    }
}