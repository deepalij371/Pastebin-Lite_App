package com.pastebinlite.controller;

import com.pastebinlite.dto.HealthResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.sql.DataSource;
import java.sql.Connection;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class HealthController {
    
    private final DataSource dataSource;
    private final RedisTemplate<String, Long> redisTemplate;
    
    @GetMapping("/healthz")
    public ResponseEntity<HealthResponse> health() {
        boolean isHealthy = checkDatabaseConnection() && checkRedisConnection();
        return ResponseEntity.ok(new HealthResponse(isHealthy));
    }
    
    private boolean checkDatabaseConnection() {
        try (Connection connection = dataSource.getConnection()) {
            return connection.isValid(2);
        } catch (Exception e) {
            return false;
        }
    }
    
    private boolean checkRedisConnection() {
        try {
            redisTemplate.getConnectionFactory().getConnection().ping();
            return true;
        } catch (Exception e) {
            return false;
        }
    }
}
