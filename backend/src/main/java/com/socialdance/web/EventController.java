package com.socialdance.web;

import com.socialdance.domain.EventType;
import com.socialdance.security.UserPrincipal;
import com.socialdance.service.EventService;
import com.socialdance.web.dto.EventPageResponse;
import com.socialdance.web.dto.EventRequest;
import com.socialdance.web.dto.EventResponse;
import jakarta.validation.Valid;
import java.time.Instant;
import java.util.Arrays;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/events")
public class EventController {

    private final EventService eventService;

    public EventController(EventService eventService) {
        this.eventService = eventService;
    }

    @GetMapping
    EventPageResponse list(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String styles,
            @RequestParam(required = false) EventType type,
            @RequestParam(required = false) Instant from,
            @RequestParam(required = false) Instant to,
            @RequestParam(defaultValue = "false") boolean includePast,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        List<String> styleSlugs =
                styles == null || styles.isBlank() ? List.of() : Arrays.asList(styles.split(","));
        return eventService.list(city, styleSlugs, type, from, to, includePast, page, size);
    }

    @GetMapping("/mine")
    List<EventResponse> mine(@AuthenticationPrincipal UserPrincipal principal) {
        return eventService.listMine(principal.getId());
    }

    @GetMapping("/{id}")
    EventResponse get(@PathVariable String id) {
        return eventService.getById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    EventResponse create(@AuthenticationPrincipal UserPrincipal principal, @Valid @RequestBody EventRequest request) {
        return eventService.create(principal.getId(), request);
    }

    @PutMapping("/{id}")
    EventResponse update(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String id,
            @Valid @RequestBody EventRequest request) {
        return eventService.update(principal.getId(), id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void delete(@AuthenticationPrincipal UserPrincipal principal, @PathVariable String id) {
        eventService.delete(principal.getId(), id);
    }
}
