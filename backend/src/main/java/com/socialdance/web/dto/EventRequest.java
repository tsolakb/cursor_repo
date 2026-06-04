package com.socialdance.web.dto;

import com.socialdance.domain.EventType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public record EventRequest(
        @NotBlank @Size(max = 255) String title,
        @NotBlank String description,
        @NotNull Instant startsAt,
        Instant endsAt,
        @NotBlank @Size(max = 255) String venueName,
        @Size(max = 512) String address,
        @NotBlank @Size(max = 128) String city,
        @NotBlank @Size(max = 128) String country,
        @NotNull EventType eventType,
        BigDecimal price,
        @Size(max = 3) String currency,
        @NotBlank @Size(max = 2048) String bannerUrl,
        @Size(max = 2048) String externalUrl,
        @NotEmpty List<String> styleSlugs) {}
