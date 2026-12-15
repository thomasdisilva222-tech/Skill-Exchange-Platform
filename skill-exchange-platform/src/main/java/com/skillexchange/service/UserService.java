package com.skillexchange.service;

import com.skillexchange.dto.*;
import com.skillexchange.entity.SkillType;
import com.skillexchange.entity.User;
import com.skillexchange.entity.UserSkill;
import com.skillexchange.exception.ResourceNotFoundException;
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
public class UserService {

    private final UserRepository userRepository;
    private final UserSkillRepository userSkillRepository;
    private final CurrentUser currentUser;

    @Transactional(readOnly = true)
    public UserResponse getMe() {
        return DtoMapper.toUserResponse(currentUser.get());
    }

    public UserResponse updateMe(UpdateProfileRequest req) {
        User user = currentUser.get();
        if (req.name() != null && !req.name().isBlank()) {
            user.setName(req.name().trim());
        }
        user.setBio(req.bio());
        user.setLocation(req.location());
        return DtoMapper.toUserResponse(userRepository.save(user));
    }

    @Transactional(readOnly = true)
    public UserProfileResponse getProfile(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        List<UserSkill> skills = userSkillRepository.findByUserId(id);
        List<UserSkillResponse> offered = skills.stream()
                .filter(s -> s.getType() == SkillType.OFFERED).map(DtoMapper::toUserSkill).toList();
        List<UserSkillResponse> wanted = skills.stream()
                .filter(s -> s.getType() == SkillType.WANTED).map(DtoMapper::toUserSkill).toList();
        return new UserProfileResponse(user.getId(), user.getName(), user.getBio(), user.getLocation(),
                user.getAverageRating(), user.getRatingCount(), user.getCreatedAt(), offered, wanted);
    }

    /** Find people who can teach a skill (name contains the query). Excludes the caller. */
    @Transactional(readOnly = true)
    public List<SkillOfferResponse> searchTeachers(String query) {
        User me = currentUser.get();
        return userSkillRepository.searchByType(SkillType.OFFERED, query.trim()).stream()
                .filter(us -> !us.getUser().getId().equals(me.getId()))
                .map(us -> new SkillOfferResponse(DtoMapper.toSummary(us.getUser()),
                        DtoMapper.toSkill(us.getSkill()), us.getLevel(), us.getDescription()))
                .toList();
    }
}
