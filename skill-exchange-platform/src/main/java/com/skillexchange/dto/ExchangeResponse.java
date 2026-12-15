package com.skillexchange.dto;

import com.skillexchange.entity.ExchangeStatus;

import java.time.LocalDateTime;

public record ExchangeResponse(
        Long id, UserSummary requester, UserSummary provider,
        SkillResponse offeredSkill, SkillResponse requestedSkill,
        String message, ExchangeStatus status,
        LocalDateTime createdAt, LocalDateTime updatedAt
) {}
