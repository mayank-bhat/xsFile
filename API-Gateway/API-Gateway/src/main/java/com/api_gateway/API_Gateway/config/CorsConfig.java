package com.api_gateway.API_Gateway.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;


@Configuration
public class CorsConfig {

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/api/**")// Apply to all API paths
                        .allowedOrigins("http://localhost:5173", "http://localhost:3000") // React local server addresses
                        .allowedMethods("GET", "PATCH","POST", "PUT", "DELETE", "OPTIONS")
                        .allowedHeaders("*")
                        .allowCredentials(true);

                registry.addMapping("/auth/**")
                        .allowedOrigins("http://localhost:5173")
                        .allowedMethods("POST")
                        .allowedHeaders("*")
                        .allowCredentials(true);

                registry.addMapping("/api/otp/**")
                        .allowedOrigins("http://localhost:5173")
                        .allowedMethods("POST", "OPTIONS")
                        .allowedHeaders("*")
                        .allowCredentials(true);

                registry.addMapping("/api/folders/**")
                        .allowedOrigins("http://localhost:5173")
                        .allowedMethods("POST", "GET","PATCH","DELETE","OPTIONS")
                        .allowedHeaders("*")
                        .allowCredentials(true);

                registry.addMapping("/api/files/**")
                        .allowedOrigins("http://localhost:5173")
                        .allowedMethods("POST", "GET","PATCH","DELETE","OPTIONS")
                        .allowedHeaders("*")
                        .allowCredentials(true);
            }
        };
    }
}

