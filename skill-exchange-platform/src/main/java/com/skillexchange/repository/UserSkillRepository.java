package com.skillexchange.repository;

import com.skillexchange.entity.SkillType;
import com.skillexchange.entity.UserSkill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Collection;
import java.util.List;

public interface UserSkillRepository extends JpaRepository<UserSkill, Long> {

    List<UserSkill> findByUserId(Long userId);

    List<UserSkill> findByUserIdAndType(Long userId, SkillType type);

    boolean existsByUserIdAndSkillIdAndType(Long userId, Long skillId, SkillType type);

    /** Other users' entries of a given type for any of the given skills (used for matching). */
    @Query("select us from UserSkill us " +
            "where us.type = :type and us.skill.id in :skillIds and us.user.id <> :userId")
    List<UserSkill> findBySkillsExcludingUser(@Param("type") SkillType type,
                                              @Param("skillIds") Collection<Long> skillIds,
                                              @Param("userId") Long userId);

    /** Free-text search over skill names for a given type. */
    @Query("select us from UserSkill us " +
            "where us.type = :type and lower(us.skill.name) like lower(concat('%', :q, '%'))")
    List<UserSkill> searchByType(@Param("type") SkillType type, @Param("q") String q);
}
