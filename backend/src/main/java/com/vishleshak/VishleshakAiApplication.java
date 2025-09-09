package com.vishleshak;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@SpringBootApplication
public class VishleshakAiApplication {

    public static void main(String[] args) {
        System.out.println("🚀 Starting Vishleshak AI Backend...");
        SpringApplication.run(VishleshakAiApplication.class, args);
        System.out.println("✅ Vishleshak AI Backend Started Successfully!");
        System.out.println("🌐 Frontend: http://localhost:3000");
        System.out.println("🔧 Backend: http://localhost:8080");
        System.out.println("💾 Database: http://localhost:8080/h2-console");
    }

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")
                        .allowedOriginPatterns("*")
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                        .allowedHeaders("*");
                        //.allowCredentials(true);
            }
        };
    }
}