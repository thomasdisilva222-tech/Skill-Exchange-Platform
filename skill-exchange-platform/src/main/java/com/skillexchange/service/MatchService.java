package com.skillexchange.service;

import com.skillexchange.dto.MatchResponse;
import com.skillexchange.entity.SkillType;
import com.skillexchange.entity.User;
import com.skillexchange.entity.UserSkill;
import com.skillexchange.repository.UserSkillRepository;
import com.skillexchange.security.CurrentUser;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class MatchService {

    private final UserSkillRepository userSkillRepository;
    private final CurrentUser currentUser;

    /**
     * Finds people to swap skills with.
     * - canTeachYou:        they OFFER something you WANT
     * - wantsToLearnFromYou: they WANT something you OFFER
     * Users in both lists are "mutual" matches and are ranked first.
     */
    public List<MatchResponse> findMatches() {
        User me = currentUser.get();
        List<UserSkill> mine = userSkillRepository.findByUserId(me.getId());

        Set<Long> wantedIds = mine.stream().filter(s -> s.getType() == SkillType.WANTED)
                .map(s -> s.getSkill().getId()).collect(Collectors.toSet());
        Set<Long> offeredIds = mine.stream().filter(s -> s.getType() == SkillType.OFFERED)
                .map(s -> s.getSkill().getId()).collect(Collectors.toSet());

        Map<Long, User> users = new LinkedHashMap<>();
        Map<Long, List<String>> canTeach = new HashMap<>();
        Map<Long, List<String>> wantsFromMe = new HashMap<>();

        if (!wantedIds.isEmpty()) {
            for (UserSkill us : userSkillRepository.findBySkillsExcludingUser(SkillType.OFFERED, wantedIds, me.getId())) {
                Long uid = us.getUser().getId();
                users.putIfAbsent(uid, us.getUser());
                canTeach.computeIfAbsent(uid, k -> new ArrayList<>()).add(us.getSkill().getName());
            }
        }
        if (!offeredIds.isEmpty()) {
            for (UserSkill us : userSkillRepository.findBySkillsExcludingUser(SkillType.WANTED, offeredIds, me.getId())) {
                Long uid = us.getUser().getId();
                users.putIfAbsent(uid, us.getUser());
                wantsFromMe.computeIfAbsent(uid, k -> new ArrayList<>()).add(us.getSkill().getName());
            }
        }

        return users.values().stream()
                .map(u -> {
                    List<String> a = canTeach.getOrDefault(u.getId(), List.of());
                    List<String> b = wantsFromMe.getOrDefault(u.getId(), List.of());
                    return new MatchResponse(DtoMapper.toSummary(u), a, b, !a.isEmpty() && !b.isEmpty());
                })
                .sorted((x, y) -> {
                    if (x.mutual() != y.mutual()) return x.mutual() ? -1 : 1;
                    int sx = x.canTeachYou().size() + x.wantsToLearnFromYou().size();
                    int sy = y.canTeachYou().size() + y.wantsToLearnFromYou().size();
                    return Integer.compare(sy, sx);
                })
                .toList();
    }
}
