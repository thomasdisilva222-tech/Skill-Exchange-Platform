package com.skillexchange.controller;

import com.skillexchange.dto.*;
import com.skillexchange.entity.ExchangeStatus;
import com.skillexchange.service.ExchangeService;
import com.skillexchange.service.MessageService;
import com.skillexchange.service.ReviewService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/exchanges")
@RequiredArgsConstructor
public class ExchangeController {

    private final ExchangeService exchangeService;
    private final MessageService messageService;
    private final ReviewService reviewService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ExchangeResponse create(@Valid @RequestBody ExchangeCreateRequest req) {
        return exchangeService.create(req);
    }

    /** ?box=all|sent|received  &status=PENDING|ACCEPTED|... */
    @GetMapping
    public List<ExchangeResponse> list(@RequestParam(defaultValue = "all") String box,
                                       @RequestParam(required = false) ExchangeStatus status) {
        return exchangeService.list(box, status);
    }

    @GetMapping("/{id}")
    public ExchangeResponse get(@PathVariable Long id) {
        return exchangeService.get(id);
    }

    @PutMapping("/{id}/accept")
    public ExchangeResponse accept(@PathVariable Long id) {
        return exchangeService.accept(id);
    }

    @PutMapping("/{id}/reject")
    public ExchangeResponse reject(@PathVariable Long id) {
        return exchangeService.reject(id);
    }

    @PutMapping("/{id}/cancel")
    public ExchangeResponse cancel(@PathVariable Long id) {
        return exchangeService.cancel(id);
    }

    @PutMapping("/{id}/complete")
    public ExchangeResponse complete(@PathVariable Long id) {
        return exchangeService.complete(id);
    }

    // ----- chat inside an exchange -----

    @GetMapping("/{id}/messages")
    public List<MessageResponse> messages(@PathVariable Long id) {
        return messageService.list(id);
    }

    @PostMapping("/{id}/messages")
    @ResponseStatus(HttpStatus.CREATED)
    public MessageResponse sendMessage(@PathVariable Long id, @Valid @RequestBody MessageRequest req) {
        return messageService.send(id, req);
    }

    // ----- review after completion -----

    @PostMapping("/{id}/reviews")
    @ResponseStatus(HttpStatus.CREATED)
    public ReviewResponse review(@PathVariable Long id, @Valid @RequestBody ReviewRequest req) {
        return reviewService.create(id, req);
    }
}
