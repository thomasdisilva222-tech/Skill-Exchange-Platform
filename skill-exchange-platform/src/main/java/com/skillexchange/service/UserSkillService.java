package com.skillexchange.service;

import com.skillexchange.dto.UserSkillRequest;
import com.skillexchange.dto.UserSkillResponse;
import com.skillexchange.entity.Skill;
import com.skillexchange.entity.SkillLevel;
import com.skillexchange.entity.SkillType;
import com.skillexchange.entity.User;
import com.skillexchange.entity.UserSkill;
import com.skillexchange.exception.BadRequestException;
import com.skillexchange.exception.ForbiddenOperationException;
import com.skillexchange.exception.ResourceNotFoundException;
import com.skillexchange.repository.SkillRepository;
import com.skillexchange.repository.UserSkillRepository;
import com.skillexchange.security.CurrentUser;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class UserSkillService {

    private final UserSkillRepository userSkillRepository;
    private final SkillRepository skillRepository;
    private final CurrentUser currentUser;

    public UserSkillResponse add(UserSkillRequest req) {
        User me = currentUser.get();
        Skill skill = skillRepository.findById(req.skillId())
                .orElseThrow(() -> new ResourceNotFoundException("Skill not found"));
        if (userSkillRepository.existsByUserIdAndSkillIdAndType(me.getId(), skill.getId(), req.type())) {
            throw new BadRequestException("You already added this skill as " + req.type());
        }
        UserSkill us = new UserSkill();
        us.setUser(me);
        us.setSkill(skill);
        us.setType(req.type());
        us.setLevel(req.level() != null ? req.level() : SkillLevel.BEGINNER);
        us.setDescription(req.description());
        return DtoMapper.toUserSkill(userSkillRepository.save(us));
    }

    @Transactional(readOnly = true)
    public List<UserSkillResponse> mySkills(SkillType type) {
        User me = currentUser.get();
        List<UserSkill> list = (type == null)
                ? userSkillRepository.findByUserId(me.getId())
                : userSkillRepository.findByUserIdAndType(me.getId(), type);
        return list.stream().map(DtoMapper::toUserSkill).toList();
    }

    public void remove(Long id) {
        User me = currentUser.get();
        UserSkill us = userSkillRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Entry not found"));
        if (!us.getUser().getId().equals(me.getId())) {
            throw new ForbiddenOperationException("This entry does not belong to you");
        }
        userSkillRepository.delete(us);
    }
}
