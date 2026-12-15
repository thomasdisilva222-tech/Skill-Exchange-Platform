package com.skillexchange.controller;

import com.skillexchange.dto.UserSkillRequest;
import com.skillexchange.dto.UserSkillResponse;
import com.skillexchange.entity.SkillType;
import com.skillexchange.service.UserSkillService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/user-skills")
@RequiredArgsConstructor
public class UserSkillController {

    private final UserSkillService userSkillService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public UserSkillResponse add(@Valid @RequestBody UserSkillRequest req) {
        return userSkillService.add(req);
    }

    /** My skills. Optional ?type=OFFERED or ?type=WANTED */
    @GetMapping
    public List<UserSkillResponse> mine(@RequestParam(required = false) SkillType type) {
        return userSkillService.mySkills(type);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> remove(@PathVariable Long id) {
        userSkillService.remove(id);
        return ResponseEntity.noContent().build();
    }
}
