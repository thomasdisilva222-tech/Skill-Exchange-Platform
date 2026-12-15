package com.skillexchange.dto;

import java.time.LocalDateTime;
import java.util.List;

public record UserProfileResponse(
        Long id, String name, String bio, String location,
        double averageRating, int ratingCount, LocalDateTime createdAt,
        List<UserSkillResponse> offeredSkills, List<UserSkillResponse> wantedSkills
) {}
