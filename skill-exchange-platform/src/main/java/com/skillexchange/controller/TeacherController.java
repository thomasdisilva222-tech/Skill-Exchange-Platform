
package com.skillexchange.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.skillexchange.dto.TeacherResponse;
import com.skillexchange.service.TeacherService;

import java.util.List;

@RestController
@RequestMapping("/api/teachers")
@CrossOrigin(origins = "http://localhost:5173")
public class TeacherController {

    private final TeacherService teacherService;

    public TeacherController(TeacherService teacherService) {
        this.teacherService = teacherService;
    }

    // Get all teachers or search by skill
    @GetMapping
    public ResponseEntity<List<TeacherResponse>> getTeachers(
            @RequestParam(required = false) String skill) {

        List<TeacherResponse> teachers =
                teacherService.findAllTeachers(skill);

        return ResponseEntity.ok(teachers);
    }

    // Get individual teacher details
    @GetMapping("/{id}")
    public ResponseEntity<TeacherResponse> getTeacherById(
            @PathVariable Long id) {

        TeacherResponse teacher =
                teacherService.findTeacherById(id);

        if (teacher == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(teacher);
    }
}
