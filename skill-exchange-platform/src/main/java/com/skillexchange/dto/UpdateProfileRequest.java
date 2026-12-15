package com.skillexchange.dto;

import jakarta.validation.constraints.Size;

public record UpdateProfileRequest(
        @Size(max = 100) String name,
        @Size(max = 500) String bio,
        @Size(max = 100) String location
) {}
