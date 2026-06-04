package com.socialdance.service;

import com.socialdance.domain.DanceStyle;
import com.socialdance.domain.Event;
import com.socialdance.domain.EventType;
import com.socialdance.domain.User;
import com.socialdance.repository.DanceStyleRepository;
import com.socialdance.repository.EventRepository;
import com.socialdance.repository.UserRepository;
import com.socialdance.spec.EventSpecifications;
import com.socialdance.web.dto.EventPageResponse;
import com.socialdance.web.dto.EventRequest;
import com.socialdance.web.dto.EventResponse;
import java.time.Instant;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class EventService {

    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final DanceStyleRepository danceStyleRepository;

    public EventService(
            EventRepository eventRepository,
            UserRepository userRepository,
            DanceStyleRepository danceStyleRepository) {
        this.eventRepository = eventRepository;
        this.userRepository = userRepository;
        this.danceStyleRepository = danceStyleRepository;
    }

    @Transactional(readOnly = true)
    public EventPageResponse list(
            String city,
            List<String> styleSlugs,
            EventType type,
            Instant from,
            Instant to,
            boolean includePast,
            int page,
            int size) {
        Specification<Event> spec = EventSpecifications.filtered(city, styleSlugs, type, from, to, includePast);
        Page<Event> result = eventRepository.findAll(
                spec,
                PageRequest.of(page, size, Sort.by(Sort.Direction.ASC, "startsAt")));
        List<EventResponse> content = result.getContent().stream().map(EventMapper::toResponse).toList();
        return new EventPageResponse(
                content, result.getNumber(), result.getSize(), result.getTotalElements(), result.getTotalPages());
    }

    @Transactional(readOnly = true)
    public EventResponse getById(String id) {
        Event event = eventRepository
                .findByIdWithDetails(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Event not found"));
        return EventMapper.toResponse(event);
    }

    @Transactional(readOnly = true)
    public List<EventResponse> listMine(String userId) {
        return eventRepository.findByUserIdWithDetails(userId).stream()
                .map(EventMapper::toResponse)
                .toList();
    }

    @Transactional
    public EventResponse create(String userId, EventRequest request) {
        validateBannerUrl(request.bannerUrl());
        User user = userRepository
                .findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not found"));
        Event event = new Event();
        event.setUser(user);
        applyRequest(event, request);
        eventRepository.save(event);
        return EventMapper.toResponse(eventRepository.findByIdWithDetails(event.getId()).orElseThrow());
    }

    @Transactional
    public EventResponse update(String userId, String eventId, EventRequest request) {
        validateBannerUrl(request.bannerUrl());
        Event event = getOwnedEvent(userId, eventId);
        applyRequest(event, request);
        eventRepository.save(event);
        return EventMapper.toResponse(eventRepository.findByIdWithDetails(event.getId()).orElseThrow());
    }

    @Transactional
    public void delete(String userId, String eventId) {
        Event event = getOwnedEvent(userId, eventId);
        eventRepository.delete(event);
    }

    private Event getOwnedEvent(String userId, String eventId) {
        Event event = eventRepository
                .findByIdWithDetails(eventId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Event not found"));
        if (!event.getUser().getId().equals(userId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Not allowed to modify this event");
        }
        return event;
    }

    private void applyRequest(Event event, EventRequest request) {
        event.setTitle(request.title().trim());
        event.setDescription(request.description().trim());
        event.setStartsAt(request.startsAt());
        event.setEndsAt(request.endsAt());
        event.setVenueName(request.venueName().trim());
        event.setAddress(request.address() != null ? request.address().trim() : null);
        event.setCity(request.city().trim());
        event.setCountry(request.country().trim());
        event.setEventType(request.eventType());
        event.setPrice(request.price());
        event.setCurrency(request.currency() != null ? request.currency() : "USD");
        event.setBannerUrl(request.bannerUrl().trim());
        event.setExternalUrl(request.externalUrl() != null ? request.externalUrl().trim() : null);
        event.setDanceStyles(resolveStyles(request.styleSlugs()));
    }

    private Set<DanceStyle> resolveStyles(List<String> slugs) {
        List<DanceStyle> styles = danceStyleRepository.findBySlugIn(slugs);
        if (styles.size() != slugs.size()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unknown dance style slug");
        }
        return new HashSet<>(styles);
    }

    private void validateBannerUrl(String bannerUrl) {
        String trimmed = bannerUrl.trim();
        if (trimmed.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Banner URL is required");
        }
        if (trimmed.startsWith("https://") || trimmed.startsWith("http://localhost") || trimmed.contains("/uploads/banners/")) {
            return;
        }
        throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Banner URL must be HTTPS or a local upload URL");
    }
}
