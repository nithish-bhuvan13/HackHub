package com.nithishbhuvan.HackHub.Service;

import com.nithishbhuvan.HackHub.Repository.EventRepository;
import com.nithishbhuvan.HackHub.dto.EventResponse;
import com.nithishbhuvan.HackHub.entity.Events;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EventService {

    private final EventRepository eventRepository;

    public List<EventResponse> exploreEvents(
            Events.RegistrationStatus status,
            String location,
            String tag,
            String keyword,
            String sortBy,
            String direction
    ) {
        String cleanLocation = (location == null || location.isBlank()) ? null : location.trim();
        String cleanTag = (tag == null || tag.isBlank()) ? null : tag.trim();
        String cleanKeyword = (keyword == null || keyword.isBlank()) ? null : keyword.trim();

        Sort.Direction sortDir = "desc".equalsIgnoreCase(direction) ? Sort.Direction.DESC : Sort.Direction.ASC;
        String safeSortField = switch (sortBy == null ? "" : sortBy) {
            case "endDate", "registrationDeadline", "eventName" -> sortBy;
            default -> "startDate";
        };

        List<Events> events = eventRepository.searchAndFilterEvents(
                status,
                cleanLocation,
                cleanTag,
                cleanKeyword,
                Sort.by(sortDir, safeSortField)
        );

        return events.stream().map(this::toResponse).toList();
    }
    private EventResponse toResponse(Events event) {
        List<String> tagList = (event.getTags() == null || event.getTags().isBlank())
                ? List.of()
                : Arrays.stream(event.getTags().split(","))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .toList();

        return EventResponse.builder()
                .id(event.getId())
                .eventName(event.getEventName())
                .organizerId(event.getOrganizer() != null ? event.getOrganizer().getId() : null)
                .organizerName(event.getOrganizer() != null ? event.getOrganizer().getName() : null)
                .startDate(event.getStartDate())
                .endDate(event.getEndDate())
                .location(event.getLocation())
                .imgUrl(event.getImgUrl())
                .registers(event.getRegisters())
                .registrationDeadline(event.getRegistrationDeadline())
                .registrationStatus(event.getRegistrationStatus())
                .tags(tagList)
                .description(event.getDescription())
                .prizePool(event.getPrizePool())
                .eligibility(event.getEligibility())
                .build();
    }

    public EventResponse getEventById(Long id) {
        Events event = eventRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Event not found with id: " + id));
        return toResponse(event);
    }
}