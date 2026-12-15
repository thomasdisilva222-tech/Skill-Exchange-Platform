package com.skillexchange.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record ExchangeCreateRequest(
        @NotNull(message = "providerId is required") Long providerId,
        @NotNull(message = "offeredSkillId (what you teach) is required") Long offeredSkillId,
        @NotNull(message = "requestedSkillId (what you want to learn) is required") Long requestedSkillId,
        @Size(max = 1000) String message
) {}
