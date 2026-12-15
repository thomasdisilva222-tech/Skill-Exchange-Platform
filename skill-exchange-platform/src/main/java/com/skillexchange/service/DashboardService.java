package com.skillexchange.service;

import com.skillexchange.dto.DashboardResponse;
import com.skillexchange.entity.ExchangeRequest;
import com.skillexchange.entity.ExchangeStatus;
import com.skillexchange.entity.SkillType;
import com.skillexchange.entity.User;
import com.skillexchange.entity.UserSkill;
import com.skillexchange.repository.ExchangeRepository;
import com.skillexchange.repository.UserSkillRepository;
import com.skillexchange.security.CurrentUser;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DashboardService {

    private final UserSkillRepository userSkillRepository;
    private final ExchangeRepository exchangeRepository;
    private final CurrentUser currentUser;

    public DashboardResponse get() {
        User me = currentUser.get();
        List<UserSkill> skills = userSkillRepository.findByUserId(me.getId());
        List<ExchangeRequest> exchanges = exchangeRepository.findAllForUser(me.getId());

        long offered = skills.stream().filter(s -> s.getType() == SkillType.OFFERED).count();
        long wanted = skills.stream().filter(s -> s.getType() == SkillType.WANTED).count();
        long pendingReceived = exchanges.stream()
                .filter(e -> e.getStatus() == ExchangeStatus.PENDING && e.getProvider().getId().equals(me.getId())).count();
        long pendingSent = exchanges.stream()
                .filter(e -> e.getStatus() == ExchangeStatus.PENDING && e.getRequester().getId().equals(me.getId())).count();
        long active = exchanges.stream().filter(e -> e.getStatus() == ExchangeStatus.ACCEPTED).count();
        long completed = exchanges.stream().filter(e -> e.getStatus() == ExchangeStatus.COMPLETED).count();

        return new DashboardResponse(offered, wanted, pendingReceived, pendingSent, active, completed,
                me.getAverageRating(), me.getRatingCount());
    }
}
