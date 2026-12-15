
package com.skillexchange.service;

import com.skillexchange.dto.SkillRequest;
import com.skillexchange.dto.SkillResponse;
import com.skillexchange.entity.Skill;
import com.skillexchange.exception.BadRequestException;
import com.skillexchange.exception.ResourceNotFoundException;
import com.skillexchange.repository.SkillRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class SkillService {

    private final SkillRepository skillRepository;

    // Get all skills with optional category and search filters
    @Transactional(readOnly = true)
    public List<SkillResponse> list(String category, String q) {

        // Use empty strings instead of null to avoid PostgreSQL
        // parameter type inference problems.
        String cat = (category == null || category.isBlank())
                ? ""
                : category.trim();

        String query = (q == null || q.isBlank())
                ? ""
                : q.trim();

        return skillRepository.search(cat, query)
                .stream()
                .map(DtoMapper::toSkill)
                .toList();
    }

    // Get all available skill categories
    @Transactional(readOnly = true)
    public List<String> categories() {
        return skillRepository.findAllCategories();
    }

    // Create a new skill
    public SkillResponse create(SkillRequest req) {

        String name = req.name().trim();

        if (name.isEmpty()) {
            throw new BadRequestException("Skill name cannot be empty");
        }

        if (skillRepository.existsByNameIgnoreCase(name)) {
            throw new BadRequestException(
                    "Skill already exists: " + name
            );
        }

        Skill skill = new Skill();

        skill.setName(name);

        skill.setCategory(
                req.category() == null || req.category().isBlank()
                        ? null
                        : req.category().trim()
        );

        skill.setDescription(
                req.description() == null
                        ? null
                        : req.description().trim()
        );

        Skill savedSkill = skillRepository.save(skill);

        return DtoMapper.toSkill(savedSkill);
    }

    // Delete a skill
    public void delete(Long id) {

        Skill skill = skillRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Skill not found with id: " + id)
                );

        skillRepository.delete(skill);
    }
}
