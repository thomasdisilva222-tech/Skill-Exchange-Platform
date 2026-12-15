package com.skillexchange.dto;

/** Public, minimal view of a user (no email). */
public record UserSummary(Long id, String name, String location, double averageRating, int ratingCount) {}
