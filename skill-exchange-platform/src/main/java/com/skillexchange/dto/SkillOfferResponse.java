package com.skillexchange.dto;

import com.skillexchange.entity.SkillLevel;

/** One search result: a user who offers a skill. */
public record SkillOfferResponse(UserSummary user, SkillResponse skill, SkillLevel level, String description) {}
