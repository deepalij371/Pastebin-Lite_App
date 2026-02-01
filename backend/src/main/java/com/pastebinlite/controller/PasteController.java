package com.pastebinlite.controller;

import com.pastebinlite.dto.PasteRequest;
import com.pastebinlite.dto.PasteResponse;
import com.pastebinlite.service.PasteService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/pastes")
@RequiredArgsConstructor
public class PasteController {
    
    private final PasteService pasteService;
    
    @PostMapping
    public ResponseEntity<PasteResponse> createPaste(@Valid @RequestBody PasteRequest request) {
        PasteResponse response = pasteService.createPaste(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<PasteResponse> getPaste(@PathVariable String id) {
        PasteResponse response = pasteService.getPaste(id);
        return ResponseEntity.ok(response);
    }
}
