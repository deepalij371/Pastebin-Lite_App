package com.pastebinlite.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class PasteResponse {
    
    private String id;
    private String url;
    private String content;
    
    @JsonProperty("remaining_views")
    private Long remainingViews;
    
    @JsonProperty("expires_at")
    private Instant expiresAt;
}
