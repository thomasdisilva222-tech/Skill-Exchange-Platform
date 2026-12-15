package com.skillexchange.dto;

import java.time.LocalDateTime;

public record ReviewResponse(Long id, Long exchangeId, Long reviewerId, String reviewerName,
                             Long revieweeId, int rating, String comment, LocalDateTime createdAt) {}
