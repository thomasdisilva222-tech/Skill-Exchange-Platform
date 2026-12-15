package com.skillexchange.service;

import com.skillexchange.dto.ReviewRequest;
import com.skillexchange.dto.ReviewResponse;
import com.skillexchange.entity.ExchangeRequest;
import com.skillexchange.entity.ExchangeStatus;
import com.skillexchange.entity.Review;
import com.skillexchange.entity.User;
import com.skillexchange.exception.BadRequestException;
import com.skillexchange.exception.ResourceNotFoundException;
import com.skillexchange.repository.ReviewRepository;
import com.skillexchange.repository.UserRepository;
import com.skillexchange.security.CurrentUser;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final UserRepository userRepository;
    private final ExchangeService exchangeService;
    private final CurrentUser currentUser;

    /** A participant reviews the other participant once the exchange is COMPLETED. */
    public ReviewResponse create(Long exchangeId, ReviewRequest req) {
        User me = currentUser.get();
        ExchangeRequest exchange = exchangeService.loadForParticipant(exchangeId, me);

        if (exchange.getStatus() != ExchangeStatus.COMPLETED) {
            throw new BadRequestException("You can review only after the exchange is completed");
        }
        if (reviewRepository.existsByExchangeIdAndReviewerId(exchangeId, me.getId())) {
            throw new BadRequestException("You have already reviewed this exchange");
        }

        User reviewee = exchange.getRequester().getId().equals(me.getId())
                ? exchange.getProvider() : exchange.getRequester();

        Review review = new Review();
        review.setExchange(exchange);
        review.setReviewer(me);
        review.setReviewee(reviewee);
        review.setRating(req.rating());
        review.setComment(req.comment());
        reviewRepository.save(review);

        // keep the running average on the reviewee up to date
        int newCount = reviewee.getRatingCount() + 1;
        double total = reviewee.getAverageRating() * reviewee.getRatingCount() + req.rating();
        reviewee.setAverageRating(Math.round(total / newCount * 100.0) / 100.0);
        reviewee.setRatingCount(newCount);
        userRepository.save(reviewee);

        return DtoMapper.toReview(review);
    }

    @Transactional(readOnly = true)
    public List<ReviewResponse> listForUser(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User not found");
        }
        return reviewRepository.findByRevieweeIdOrderByCreatedAtDesc(userId).stream()
                .map(DtoMapper::toReview).toList();
    }
}
