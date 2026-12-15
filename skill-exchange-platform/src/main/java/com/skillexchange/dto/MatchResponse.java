package com.skillexchange.dto;

import java.util.List;

/**
 * canTeachYou: skills this user offers that you want.
 * wantsToLearnFromYou: skills this user wants that you offer.
 * mutual: both lists are non-empty (a true skill swap).
 */
public record MatchResponse(
        UserSummary user,
        List<String> canTeachYou,
        List<String> wantsToLearnFromYou,
        boolean mutual
) {}
