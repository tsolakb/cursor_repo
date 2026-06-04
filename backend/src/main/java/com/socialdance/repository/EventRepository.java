package com.socialdance.repository;

import com.socialdance.domain.Event;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface EventRepository extends JpaRepository<Event, String>, JpaSpecificationExecutor<Event> {

    @EntityGraph(attributePaths = {"danceStyles", "user"})
    @Query("SELECT e FROM Event e WHERE e.id = :id")
    Optional<Event> findByIdWithDetails(@Param("id") String id);

    @EntityGraph(attributePaths = {"danceStyles", "user"})
    @Query("SELECT e FROM Event e WHERE e.user.id = :userId ORDER BY e.startsAt DESC")
    List<Event> findByUserIdWithDetails(@Param("userId") String userId);
}
