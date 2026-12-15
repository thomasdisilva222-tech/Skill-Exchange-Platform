package com.skillexchange.repository;

import com.skillexchange.entity.ExchangeRequest;
import com.skillexchange.entity.ExchangeStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ExchangeRepository extends JpaRepository<ExchangeRequest, Long> {

    @Query("select e from ExchangeRequest e " +
            "where e.requester.id = :uid or e.provider.id = :uid " +
            "order by e.createdAt desc")
    List<ExchangeRequest> findAllForUser(@Param("uid") Long uid);

    boolean existsByRequesterIdAndProviderIdAndRequestedSkillIdAndStatus(
            Long requesterId, Long providerId, Long requestedSkillId, ExchangeStatus status);
}
