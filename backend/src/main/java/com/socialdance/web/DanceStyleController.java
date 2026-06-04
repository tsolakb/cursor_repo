package com.socialdance.web;

import com.socialdance.repository.DanceStyleRepository;
import com.socialdance.web.dto.DanceStyleResponse;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/dance-styles")
public class DanceStyleController {

    private final DanceStyleRepository danceStyleRepository;

    public DanceStyleController(DanceStyleRepository danceStyleRepository) {
        this.danceStyleRepository = danceStyleRepository;
    }

    @GetMapping
    List<DanceStyleResponse> list() {
        return danceStyleRepository.findAll().stream()
                .map(s -> new DanceStyleResponse(s.getId(), s.getSlug(), s.getLabel()))
                .toList();
    }
}
