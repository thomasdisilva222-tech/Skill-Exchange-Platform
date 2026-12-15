package com.skillexchange.dto;

import com.skillexchange.entity.SkillLevel;
import com.skillexchange.entity.SkillType;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record UserSkillRequest(
        @NotNull(message = "skillId is required") Long skillId,
        @NotNull(message = "type is required (OFFERED or WANTED)") SkillType type,
        SkillLevel level,
        @Size(max = 500) String description
) {}
