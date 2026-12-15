package com.skillexchange.dto;

import java.time.LocalDateTime;

public record MessageResponse(Long id, Long exchangeId, Long senderId, String senderName,
                              String content, LocalDateTime sentAt) {}
