package com.socialdance.web.dto;

import com.socialdance.domain.EventType;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public record EventResponse(
        String id,
        String title,
        String description,
        Instant startsAt,
        Instant endsAt,
        String venueName,
        String address,
        String city,
        String country,
        EventType eventType,
        BigDecimal price,
        String currency,
        String bannerUrl,
        String externalUrl,
        String posterId,
        String posterName,
        List<DanceStyleResponse> danceStyles,
        Instant createdAt,
        Instant updatedAt) {}
