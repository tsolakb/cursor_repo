package com.socialdance.spec;

import com.socialdance.domain.DanceStyle;
import com.socialdance.domain.Event;
import com.socialdance.domain.EventType;
import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.JoinType;
import jakarta.persistence.criteria.Predicate;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import org.springframework.data.jpa.domain.Specification;

public final class EventSpecifications {

    private EventSpecifications() {}

    public static Specification<Event> filtered(
            String city,
            List<String> styleSlugs,
            EventType type,
            Instant from,
            Instant to,
            boolean includePast) {
        return (root, query, cb) -> {
            if (query != null) {
                query.distinct(true);
                root.fetch("danceStyles", JoinType.LEFT);
                root.fetch("user", JoinType.LEFT);
            }
            List<Predicate> predicates = new ArrayList<>();
            if (!includePast) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("startsAt"), Instant.now()));
            }
            if (city != null && !city.isBlank()) {
                predicates.add(cb.like(cb.lower(root.get("city")), "%" + city.trim().toLowerCase() + "%"));
            }
            if (type != null) {
                predicates.add(cb.equal(root.get("eventType"), type));
            }
            if (from != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("startsAt"), from));
            }
            if (to != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("startsAt"), to));
            }
            if (styleSlugs != null && !styleSlugs.isEmpty()) {
                Join<Event, DanceStyle> styles = root.join("danceStyles");
                predicates.add(styles.get("slug").in(styleSlugs));
            }
            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }
}
