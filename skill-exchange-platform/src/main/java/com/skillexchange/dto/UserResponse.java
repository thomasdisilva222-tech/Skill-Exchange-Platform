package com.skillexchange.dto;

import com.skillexchange.entity.Role;

import java.time.LocalDateTime;

/** Full user details - only returned to the user themself. */
public record UserResponse(
        Long id, String name, String email, String bio, String location,
        Role role, double averageRating, int ratingCount, LocalDateTime createdAt
) {}
