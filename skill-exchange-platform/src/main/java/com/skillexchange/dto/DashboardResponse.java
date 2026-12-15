package com.skillexchange.dto;

public record DashboardResponse(
        long offeredSkills, long wantedSkills,
        long pendingReceived, long pendingSent,
        long activeExchanges, long completedExchanges,
        double averageRating, int ratingCount
) {}
