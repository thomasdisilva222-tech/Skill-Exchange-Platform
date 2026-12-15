package com.skillexchange.service;

import com.skillexchange.dto.MessageRequest;
import com.skillexchange.dto.MessageResponse;
import com.skillexchange.entity.ExchangeRequest;
import com.skillexchange.entity.ExchangeStatus;
import com.skillexchange.entity.Message;
import com.skillexchange.entity.User;
import com.skillexchange.exception.BadRequestException;
import com.skillexchange.repository.MessageRepository;
import com.skillexchange.security.CurrentUser;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class MessageService {

    private final MessageRepository messageRepository;
    private final ExchangeService exchangeService;
    private final CurrentUser currentUser;

    @Transactional(readOnly = true)
    public List<MessageResponse> list(Long exchangeId) {
        User me = currentUser.get();
        exchangeService.loadForParticipant(exchangeId, me);
        return messageRepository.findByExchangeIdOrderBySentAtAsc(exchangeId).stream()
                .map(DtoMapper::toMessage).toList();
    }

    public MessageResponse send(Long exchangeId, MessageRequest req) {
        User me = currentUser.get();
        ExchangeRequest exchange = exchangeService.loadForParticipant(exchangeId, me);
        if (exchange.getStatus() == ExchangeStatus.REJECTED || exchange.getStatus() == ExchangeStatus.CANCELLED) {
            throw new BadRequestException("Chat is closed for a " + exchange.getStatus() + " exchange");
        }
        Message m = new Message();
        m.setExchange(exchange);
        m.setSender(me);
        m.setContent(req.content().trim());
        return DtoMapper.toMessage(messageRepository.save(m));
    }
}
