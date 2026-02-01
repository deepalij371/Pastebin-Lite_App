package com.pastebinlite.util;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import java.time.Instant;

/**
 * Provides current time with support for deterministic testing via x-test-now-ms header.
 * When TEST_MODE=1, uses x-test-now-ms header if present, otherwise uses system time.
 */
@Component
public class TimeProvider {
    
    @Value("${TEST_MODE:0}")
    private String testMode;
    
    public Instant now() {
        if ("1".equals(testMode)) {
            ServletRequestAttributes attributes = 
                (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();
            
            if (attributes != null) {
                HttpServletRequest request = attributes.getRequest();
                String testNowMs = request.getHeader("x-test-now-ms");
                
                if (testNowMs != null && !testNowMs.isEmpty()) {
                    try {
                        long epochMilli = Long.parseLong(testNowMs);
                        return Instant.ofEpochMilli(epochMilli);
                    } catch (NumberFormatException e) {
                        // Fall through to system time
                    }
                }
            }
        }
        return Instant.now();
    }
}
