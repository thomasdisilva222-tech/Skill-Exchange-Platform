package com.skillexchange.controller;

import com.skillexchange.dto.SkillRequest;
import com.skillexchange.dto.SkillResponse;
import com.skillexchange.service.SkillService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/skills")
@RequiredArgsConstructor
public class SkillController {

    private final SkillService skillService;

    /** Public. Optional filters: ?category=Programming&q=ja */
    @GetMapping
    public List<SkillResponse> list(@RequestParam(required = false) String category,
                                    @RequestParam(required = false) String q) {
        return skillService.list(category, q);
    }

    @GetMapping("/categories")
    public List<String> categories() {
        return skillService.categories();
    }

    /** Any logged-in user can add a missing skill to the catalogue. */
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public SkillResponse create(@Valid @RequestBody SkillRequest req) {
        return skillService.create(req);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        skillService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
