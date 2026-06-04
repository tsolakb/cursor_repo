package com.socialdance.service;

import com.socialdance.domain.DanceStyle;
import com.socialdance.domain.Event;
import com.socialdance.web.dto.DanceStyleResponse;
import com.socialdance.web.dto.EventResponse;
import java.util.Comparator;
import java.util.List;

public final class EventMapper {

    private EventMapper() {}

    public static EventResponse toResponse(Event event) {
        List<DanceStyleResponse> styles = event.getDanceStyles().stream()
                .sorted(Comparator.comparing(DanceStyle::getLabel))
                .map(s -> new DanceStyleResponse(s.getId(), s.getSlug(), s.getLabel()))
                .toList();
        return new EventResponse(
                event.getId(),
                event.getTitle(),
                event.getDescription(),
                event.getStartsAt(),
                event.getEndsAt(),
                event.getVenueName(),
                event.getAddress(),
                event.getCity(),
                event.getCountry(),
                event.getEventType(),
                event.getPrice(),
                event.getCurrency(),
                event.getBannerUrl(),
                event.getExternalUrl(),
                event.getUser().getId(),
                event.getUser().getName(),
                styles,
                event.getCreatedAt(),
                event.getUpdatedAt());
    }
}
