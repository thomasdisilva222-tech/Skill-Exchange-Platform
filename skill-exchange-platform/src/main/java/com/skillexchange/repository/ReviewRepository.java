package com.skillexchange.repository;

import com.skillexchange.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long> {
    boolean existsByExchangeIdAndReviewerId(Long exchangeId, Long reviewerId);
    List<Review> findByRevieweeIdOrderByCreatedAtDesc(Long revieweeId);
}
