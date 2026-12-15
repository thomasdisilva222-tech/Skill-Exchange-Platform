package com.skillexchange.controller;

import com.skillexchange.dto.*;
import com.skillexchange.service.ReviewService;
import com.skillexchange.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;
    private final ReviewService reviewService;

    @GetMapping("/me")
    public UserResponse me() {
        return userService.getMe();
    }

    @PutMapping("/me")
    public UserResponse updateMe(@Valid @RequestBody UpdateProfileRequest req) {
        return userService.updateMe(req);
    }

    /** Search teachers by skill name, e.g. /api/users/search?skill=java */
    @GetMapping("/search")
    public List<SkillOfferResponse> search(@RequestParam("skill") String skill) {
        return userService.searchTeachers(skill);
    }

    @GetMapping("/{id}")
    public UserProfileResponse profile(@PathVariable Long id) {
        return userService.getProfile(id);
    }

    @GetMapping("/{id}/reviews")
    public List<ReviewResponse> reviews(@PathVariable Long id) {
        return reviewService.listForUser(id);
    }
}
