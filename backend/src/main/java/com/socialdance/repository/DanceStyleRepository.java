package com.socialdance.repository;

import com.socialdance.domain.DanceStyle;
import java.util.Collection;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DanceStyleRepository extends JpaRepository<DanceStyle, Long> {
    Optional<DanceStyle> findBySlug(String slug);

    List<DanceStyle> findBySlugIn(Collection<String> slugs);
}
