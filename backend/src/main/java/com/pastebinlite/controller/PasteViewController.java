package com.pastebinlite.controller;

import com.pastebinlite.dto.PasteResponse;
import com.pastebinlite.exception.PasteNotFoundException;
import com.pastebinlite.service.PasteService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@Controller
@RequiredArgsConstructor
public class PasteViewController {
    
    private final PasteService pasteService;
    
    @GetMapping("/p/{id}")
    public String viewPaste(@PathVariable String id, Model model) {
        try {
            PasteResponse paste = pasteService.getPaste(id);
            model.addAttribute("content", paste.getContent());
            model.addAttribute("remainingViews", paste.getRemainingViews());
            model.addAttribute("expiresAt", paste.getExpiresAt());
            return "paste";
        } catch (PasteNotFoundException e) {
            return "error";
        }
    }
}
