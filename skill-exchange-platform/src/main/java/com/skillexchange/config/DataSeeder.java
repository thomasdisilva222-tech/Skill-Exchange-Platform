package com.skillexchange.config;

import com.skillexchange.entity.*;
import com.skillexchange.repository.SkillRepository;
import com.skillexchange.repository.UserRepository;
import com.skillexchange.repository.UserSkillRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/** Seeds a skill catalogue, an admin and a few demo users on first run. */
@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final SkillRepository skillRepository;
    private final UserRepository userRepository;
    private final UserSkillRepository userSkillRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) {
        if (skillRepository.count() == 0) {
            String[][] skills = {
                    {"Java", "Programming"}, {"Python", "Programming"}, {"JavaScript", "Programming"},
                    {"React", "Programming"}, {"Spring Boot", "Programming"}, {"SQL", "Programming"},
                    {"UI/UX Design", "Design"}, {"Graphic Design", "Design"}, {"Photography", "Design"},
                    {"Guitar", "Music"}, {"Piano", "Music"}, {"Singing", "Music"},
                    {"English Speaking", "Language"}, {"Spanish", "Language"}, {"Tamil", "Language"},
                    {"Public Speaking", "Soft Skills"}, {"Resume Writing", "Soft Skills"},
                    {"Cooking", "Lifestyle"}, {"Yoga", "Fitness"}, {"Chess", "Games"}
            };
            for (String[] s : skills) {
                Skill skill = new Skill();
                skill.setName(s[0]);
                skill.setCategory(s[1]);
                skillRepository.save(skill);
            }
        }

        if (userRepository.count() == 0) {
            createUser("Admin", "admin@skillswap.com", "Admin@123", Role.ADMIN, "Platform admin", "Chennai");

            User alice = createUser("Alice", "alice@demo.com", "Demo@123", Role.USER, "Final-year CSE student", "Chennai");
            User bob = createUser("Bob", "bob@demo.com", "Demo@123", Role.USER, "Musician and hobby coder", "Coimbatore");
            User carol = createUser("Carol", "carol@demo.com", "Demo@123", Role.USER, "Photographer, learning Spanish", "Madurai");

            link(alice, "Java", SkillType.OFFERED, SkillLevel.ADVANCED, "Core Java and Spring Boot basics");
            link(alice, "Guitar", SkillType.WANTED, SkillLevel.BEGINNER, "Want to learn chords");
            link(bob, "Guitar", SkillType.OFFERED, SkillLevel.EXPERT, "Acoustic and electric");
            link(bob, "Java", SkillType.WANTED, SkillLevel.BEGINNER, "Want to learn programming");
            link(carol, "Photography", SkillType.OFFERED, SkillLevel.ADVANCED, "Portraits and street");
            link(carol, "Java", SkillType.WANTED, SkillLevel.BEGINNER, null);
            link(carol, "Spanish", SkillType.OFFERED, SkillLevel.INTERMEDIATE, null);
        }
    }

    private User createUser(String name, String email, String rawPassword, Role role, String bio, String location) {
        User u = new User();
        u.setName(name);
        u.setEmail(email);
        u.setPassword(passwordEncoder.encode(rawPassword));
        u.setRole(role);
        u.setBio(bio);
        u.setLocation(location);
        return userRepository.save(u);
    }

    private void link(User user, String skillName, SkillType type, SkillLevel level, String description) {
        Skill skill = skillRepository.findByNameIgnoreCase(skillName).orElseThrow();
        UserSkill us = new UserSkill();
        us.setUser(user);
        us.setSkill(skill);
        us.setType(type);
        us.setLevel(level);
        us.setDescription(description);
        userSkillRepository.save(us);
    }
}
