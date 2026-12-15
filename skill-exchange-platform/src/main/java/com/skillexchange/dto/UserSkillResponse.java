package com.skillexchange.dto;

import com.skillexchange.entity.SkillLevel;
import com.skillexchange.entity.SkillType;

public record UserSkillResponse(Long id, SkillResponse skill, SkillType type, SkillLevel level, String description) {}
