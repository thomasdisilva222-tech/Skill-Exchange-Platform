
package com.skillexchange.service;

import org.springframework.stereotype.Service;

import com.skillexchange.dto.TeacherResponse;
import com.skillexchange.entity.Skill;
import com.skillexchange.entity.User;
import com.skillexchange.entity.UserSkill;
import com.skillexchange.repository.UserSkillRepository;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class TeacherService {

    private final UserSkillRepository userSkillRepository;

    public TeacherService(UserSkillRepository userSkillRepository) {
        this.userSkillRepository = userSkillRepository;
    }

    public List<TeacherResponse> findAllTeachers(String skillName) {

        List<UserSkill> userSkills = userSkillRepository.findAll();

        Map<Long, TeacherResponse> teachers = new LinkedHashMap<>();

        for (UserSkill userSkill : userSkills) {

            User user = userSkill.getUser();
            Skill skill = userSkill.getSkill();

            if (user == null || skill == null) {
                continue;
            }

            String currentSkill = skill.getName();

            if (skillName != null && !skillName.isBlank()
                    && !currentSkill.toLowerCase()
                    .contains(skillName.toLowerCase())) {
                continue;
            }

            Long userId = user.getId();

            TeacherResponse teacher = teachers.get(userId);

            if (teacher == null) {
                teacher = new TeacherResponse(
                    user.getId(),
                    user.getName(),
                    user.getBio(),
                    user.getProfileImage(),
                    new ArrayList<>()
                );

                teachers.put(userId, teacher);
            }

            if (!teacher.getSkillsOffered().contains(currentSkill)) {
                teacher.getSkillsOffered().add(currentSkill);
            }
        }

        return new ArrayList<>(teachers.values());
    }

    public TeacherResponse findTeacherById(Long id) {

        return findAllTeachers(null)
                .stream()
                .filter(teacher -> teacher.getUserId().equals(id))
                .findFirst()
                .orElse(null);
    }
}
