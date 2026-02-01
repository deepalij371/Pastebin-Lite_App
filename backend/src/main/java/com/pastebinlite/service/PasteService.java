package com.pastebinlite.service;

import com.pastebinlite.dto.PasteRequest;
import com.pastebinlite.dto.PasteResponse;
import com.pastebinlite.exception.PasteNotFoundException;
import com.pastebinlite.model.Paste;
import com.pastebinlite.repository.PasteRepository;
import com.pastebinlite.util.TimeProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.Instant;

@Slf4j
@Service
@RequiredArgsConstructor
public class PasteService {
    
    private final PasteRepository pasteRepository;
    private final RedisTemplate<String, Long> redisTemplate;
    private final TimeProvider timeProvider;
    
    @Value("${app.base-url}")
    private String baseUrl;
    
    private static final String VIEW_COUNT_PREFIX = "paste:views:";
    
    @Transactional
    public PasteResponse createPaste(PasteRequest request) {
        Paste paste = new Paste();
        paste.setContent(request.getContent());
        paste.setCreatedAt(timeProvider.now());
        
        // Set expiration time if TTL is provided
        if (request.getTtlSeconds() != null) {
            Instant expiresAt = paste.getCreatedAt().plusSeconds(request.getTtlSeconds());
            paste.setExpiresAt(expiresAt);
        }
        
        // Set max views if provided
        if (request.getMaxViews() != null) {
            paste.setMaxViews(request.getMaxViews());
            // Initialize Redis counter
            // We'll start from maxViews and decrement on each view
        }
        
        paste = pasteRepository.save(paste);
        
        // Initialize view counter in Redis if max_views is set
        if (paste.getMaxViews() != null) {
            String redisKey = VIEW_COUNT_PREFIX + paste.getId();
            redisTemplate.opsForValue().set(redisKey, Long.valueOf(paste.getMaxViews()));
        }
        
        String url = baseUrl + "/p/" + paste.getId();
        
        return PasteResponse.builder()
                .id(paste.getId())
                .url(url)
                .build();
    }
    
    @Transactional
    public PasteResponse getPaste(String id) {
        Paste paste = pasteRepository.findById(id)
                .orElseThrow(() -> new PasteNotFoundException("Paste not found"));
        
        // Check if already marked as expired
        if (paste.isExpired()) {
            throw new PasteNotFoundException("Paste not found");
        }
        
        Instant now = timeProvider.now();
        
        // Check TTL expiration
        if (paste.getExpiresAt() != null && now.isAfter(paste.getExpiresAt())) {
            paste.setExpired(true);
            pasteRepository.save(paste);
            throw new PasteNotFoundException("Paste not found");
        }
        
        // Handle view count
        Long remainingViews = null;
        if (paste.getMaxViews() != null) {
            String redisKey = VIEW_COUNT_PREFIX + paste.getId();
            
            // Decrement the counter atomically
            Long newCount = redisTemplate.opsForValue().decrement(redisKey);
            
            if (newCount == null || newCount < 0) {
                // Counter doesn't exist or exceeded - paste is unavailable
                paste.setExpired(true);
                pasteRepository.save(paste);
                throw new PasteNotFoundException("Paste not found");
            }
            
            remainingViews = newCount;
            
            // If this was the last view, mark as expired
            if (newCount == 0) {
                paste.setExpired(true);
                pasteRepository.save(paste);
            }
        }
        
        return PasteResponse.builder()
                .content(paste.getContent())
                .remainingViews(remainingViews)
                .expiresAt(paste.getExpiresAt())
                .build();
    }
}
