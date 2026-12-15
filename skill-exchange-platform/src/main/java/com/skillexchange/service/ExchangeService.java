package com.skillexchange.service;

import com.skillexchange.dto.ExchangeCreateRequest;
import com.skillexchange.dto.ExchangeResponse;
import com.skillexchange.entity.*;
import com.skillexchange.exception.BadRequestException;
import com.skillexchange.exception.ForbiddenOperationException;
import com.skillexchange.exception.ResourceNotFoundException;
import com.skillexchange.repository.ExchangeRepository;
import com.skillexchange.repository.SkillRepository;
import com.skillexchange.repository.UserRepository;
import com.skillexchange.repository.UserSkillRepository;
import com.skillexchange.security.CurrentUser;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ExchangeService {

    private final ExchangeRepository exchangeRepository;
    private final UserRepository userRepository;
    private final SkillRepository skillRepository;
    private final UserSkillRepository userSkillRepository;
    private final CurrentUser currentUser;

    public ExchangeResponse create(ExchangeCreateRequest req) {
        User me = currentUser.get();
        if (req.providerId().equals(me.getId())) {
            throw new BadRequestException("You cannot start an exchange with yourself");
        }
        User provider = userRepository.findById(req.providerId())
                .orElseThrow(() -> new ResourceNotFoundException("Provider not found"));
        Skill offered = skillRepository.findById(req.offeredSkillId())
                .orElseThrow(() -> new ResourceNotFoundException("Offered skill not found"));
        Skill requested = skillRepository.findById(req.requestedSkillId())
                .orElseThrow(() -> new ResourceNotFoundException("Requested skill not found"));

        if (!userSkillRepository.existsByUserIdAndSkillIdAndType(me.getId(), offered.getId(), SkillType.OFFERED)) {
            throw new BadRequestException("You do not offer the skill: " + offered.getName());
        }
        if (!userSkillRepository.existsByUserIdAndSkillIdAndType(provider.getId(), requested.getId(), SkillType.OFFERED)) {
            throw new BadRequestException(provider.getName() + " does not offer the skill: " + requested.getName());
        }
        if (exchangeRepository.existsByRequesterIdAndProviderIdAndRequestedSkillIdAndStatus(
                me.getId(), provider.getId(), requested.getId(), ExchangeStatus.PENDING)) {
            throw new BadRequestException("You already have a pending request for this skill with this user");
        }

        ExchangeRequest e = new ExchangeRequest();
        e.setRequester(me);
        e.setProvider(provider);
        e.setOfferedSkill(offered);
        e.setRequestedSkill(requested);
        e.setMessage(req.message());
        e.setStatus(ExchangeStatus.PENDING);
        return DtoMapper.toExchange(exchangeRepository.save(e));
    }

    /** box = all | sent | received */
    @Transactional(readOnly = true)
    public List<ExchangeResponse> list(String box, ExchangeStatus status) {
        User me = currentUser.get();
        return exchangeRepository.findAllForUser(me.getId()).stream()
                .filter(e -> switch (box == null ? "all" : box.toLowerCase()) {
                    case "sent" -> e.getRequester().getId().equals(me.getId());
                    case "received" -> e.getProvider().getId().equals(me.getId());
                    default -> true;
                })
                .filter(e -> status == null || e.getStatus() == status)
                .map(DtoMapper::toExchange)
                .toList();
    }

    @Transactional(readOnly = true)
    public ExchangeResponse get(Long id) {
        return DtoMapper.toExchange(loadForParticipant(id, currentUser.get()));
    }

    /** Provider accepts a pending request. */
    public ExchangeResponse accept(Long id) {
        User me = currentUser.get();
        ExchangeRequest e = find(id);
        requireProvider(e, me);
        requireStatus(e, ExchangeStatus.PENDING);
        e.setStatus(ExchangeStatus.ACCEPTED);
        return DtoMapper.toExchange(e);
    }

    /** Provider rejects a pending request. */
    public ExchangeResponse reject(Long id) {
        User me = currentUser.get();
        ExchangeRequest e = find(id);
        requireProvider(e, me);
        requireStatus(e, ExchangeStatus.PENDING);
        e.setStatus(ExchangeStatus.REJECTED);
        return DtoMapper.toExchange(e);
    }

    /** Requester cancels a pending or accepted request. */
    public ExchangeResponse cancel(Long id) {
        User me = currentUser.get();
        ExchangeRequest e = find(id);
        if (!e.getRequester().getId().equals(me.getId())) {
            throw new ForbiddenOperationException("Only the requester can cancel this exchange");
        }
        requireStatus(e, ExchangeStatus.PENDING, ExchangeStatus.ACCEPTED);
        e.setStatus(ExchangeStatus.CANCELLED);
        return DtoMapper.toExchange(e);
    }

    /** Either participant marks an accepted exchange as completed. */
    public ExchangeResponse complete(Long id) {
        User me = currentUser.get();
        ExchangeRequest e = loadForParticipant(id, me);
        requireStatus(e, ExchangeStatus.ACCEPTED);
        e.setStatus(ExchangeStatus.COMPLETED);
        return DtoMapper.toExchange(e);
    }

    /** Shared helper: loads an exchange and checks that the user takes part in it. */
    public ExchangeRequest loadForParticipant(Long id, User user) {
        ExchangeRequest e = find(id);
        boolean participant = e.getRequester().getId().equals(user.getId())
                || e.getProvider().getId().equals(user.getId());
        if (!participant) {
            throw new ForbiddenOperationException("You are not part of this exchange");
        }
        return e;
    }

    private ExchangeRequest find(Long id) {
        return exchangeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Exchange not found"));
    }

    private void requireProvider(ExchangeRequest e, User me) {
        if (!e.getProvider().getId().equals(me.getId())) {
            throw new ForbiddenOperationException("Only the provider can do this");
        }
    }

    private void requireStatus(ExchangeRequest e, ExchangeStatus... allowed) {
        for (ExchangeStatus s : allowed) {
            if (e.getStatus() == s) return;
        }
        throw new BadRequestException("Not allowed while the exchange is " + e.getStatus());
    }
}
