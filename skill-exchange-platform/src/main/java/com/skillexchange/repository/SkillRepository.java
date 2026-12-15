
package com.skillexchange.repository;

import com.skillexchange.entity.Skill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface SkillRepository extends JpaRepository<Skill, Long> {

    boolean existsByNameIgnoreCase(String name);

    Optional<Skill> findByNameIgnoreCase(String name);

    @Query("""
    SELECT s FROM Skill s
    WHERE (:category = '' OR LOWER(s.category) = LOWER(:category))
    AND (:q = '' OR LOWER(s.name) LIKE LOWER(CONCAT('%', :q, '%')))
    ORDER BY s.name
    """)
List<Skill> search(
        @Param("category") String category,
        @Param("q") String q
);

    @Query("""
        SELECT DISTINCT s.category
        FROM Skill s
        WHERE s.category IS NOT NULL
        ORDER BY s.category
        """)
    List<String> findAllCategories();
}
