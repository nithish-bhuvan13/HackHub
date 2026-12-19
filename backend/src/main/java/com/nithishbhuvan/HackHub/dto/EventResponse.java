package com.nithishbhuvan.HackHub.dto;

import com.nithishbhuvan.HackHub.entity.Events;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class EventResponse {
    private Long id;
    private String eventName;
    private Long organizerId;
    private String organizerName;
    private LocalDate startDate;
    private LocalDate endDate;
    private String location;
    private String imgUrl;
    private int registers;
    private LocalDateTime registrationDeadline;
    private Events.RegistrationStatus registrationStatus;
    private List<String> tags;
    private String description;

    private String prizePool;
    private String eligibility;
}