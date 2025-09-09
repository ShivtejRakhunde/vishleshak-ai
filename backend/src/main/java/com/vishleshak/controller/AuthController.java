package com.vishleshak.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.Map;
import java.util.HashMap;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        String password = request.get("password");

        Map<String, Object> response = new HashMap<>();

        if ("admin".equals(username) && "password".equals(password)) {
            response.put("success", true);
            response.put("token", "demo-admin-token-12345");
            response.put("role", "ADMIN");
            response.put("username", username);
            response.put("firstName", "Admin");
            response.put("lastName", "User");
            response.put("email", "admin@vishleshak.com");
            response.put("message", "Login successful");
        } else if ("recruiter1".equals(username) && "password".equals(password)) {
            response.put("success", true);
            response.put("token", "demo-recruiter-token-12345");
            response.put("role", "RECRUITER");
            response.put("username", username);
            response.put("firstName", "John");
            response.put("lastName", "Recruiter");
            response.put("email", "recruiter1@company.com");
            response.put("message", "Login successful");
        } else if ("candidate1".equals(username) && "password".equals(password)) {
            response.put("success", true);
            response.put("token", "demo-candidate-token-12345");
            response.put("role", "CANDIDATE");
            response.put("username", username);
            response.put("firstName", "Jane");
            response.put("lastName", "Smith");
            response.put("email", "candidate1@email.com");
            response.put("message", "Login successful");
        } else {
            response.put("success", false);
            response.put("error", "Invalid username or password");
            return ResponseEntity.badRequest().body(response);
        }

        response.put("loginTime", LocalDateTime.now().toString());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@RequestBody Map<String, String> request) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "User registered successfully");
        response.put("username", request.get("username"));
        response.put("email", request.get("email"));
        return ResponseEntity.ok(response);
    }
}