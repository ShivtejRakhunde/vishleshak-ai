package com.vishleshak.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.HashMap;
import java.util.Map;
import java.time.LocalDateTime;

@RestController
public class HomeController {

    @GetMapping("/")
    public Map<String, Object> home() {
        Map<String, Object> response = new HashMap<>();
        response.put("message", "🎉 Vishleshak AI Backend is running!");
        response.put("status", "success");
        response.put("service", "Vishleshak AI - Resume Screening Platform");
        response.put("version", "1.0.0");
        response.put("timestamp", LocalDateTime.now().toString());
        response.put("features", new String[]{
            "AI Resume Parsing", 
            "Job Matching", 
            "Multi-role Authentication",
            "Analytics Dashboard"
        });
        return response;
    }

    @GetMapping("/health")
    public Map<String, Object> health() {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "UP");
        response.put("service", "Vishleshak AI Backend");
        response.put("database", "H2 (Connected)");
        response.put("timestamp", LocalDateTime.now().toString());
        return response;
    }
}