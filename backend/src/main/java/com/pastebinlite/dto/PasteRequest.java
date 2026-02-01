package com.pastebinlite.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class PasteRequest {
    
    @NotBlank(message = "Content is required and must not be empty")
    private String content;
    
    @JsonProperty("ttl_seconds")
    @Min(value = 1, message = "ttl_seconds must be at least 1")
    private Integer ttlSeconds;
    
    @JsonProperty("max_views")
    @Min(value = 1, message = "max_views must be at least 1")
    private Integer maxViews;
}
