package com.skillexchange.service;

import com.skillexchange.dto.*;
import com.skillexchange.entity.*;

/** Entity -> DTO conversion. Call inside a @Transactional method (lazy relations). */
public final class DtoMapper {

    private DtoMapper() {}

    public static UserResponse toUserResponse(User u) {
        return new UserResponse(u.getId(), u.getName(), u.getEmail(), u.getBio(), u.getLocation(),
                u.getRole(), u.getAverageRating(), u.getRatingCount(), u.getCreatedAt());
    }

    public static UserSummary toSummary(User u) {
        return new UserSummary(u.getId(), u.getName(), u.getLocation(), u.getAverageRating(), u.getRatingCount());
    }

    public static SkillResponse toSkill(Skill s) {
        return new SkillResponse(s.getId(), s.getName(), s.getCategory(), s.getDescription());
    }

    public static UserSkillResponse toUserSkill(UserSkill us) {
        return new UserSkillResponse(us.getId(), toSkill(us.getSkill()), us.getType(), us.getLevel(), us.getDescription());
    }

    public static ExchangeResponse toExchange(ExchangeRequest e) {
        return new ExchangeResponse(e.getId(), toSummary(e.getRequester()), toSummary(e.getProvider()),
                toSkill(e.getOfferedSkill()), toSkill(e.getRequestedSkill()),
                e.getMessage(), e.getStatus(), e.getCreatedAt(), e.getUpdatedAt());
    }

    public static MessageResponse toMessage(Message m) {
        return new MessageResponse(m.getId(), m.getExchange().getId(), m.getSender().getId(),
                m.getSender().getName(), m.getContent(), m.getSentAt());
    }

    public static ReviewResponse toReview(Review r) {
        return new ReviewResponse(r.getId(), r.getExchange().getId(), r.getReviewer().getId(),
                r.getReviewer().getName(), r.getReviewee().getId(), r.getRating(),
                r.getComment(), r.getCreatedAt());
    }
}
