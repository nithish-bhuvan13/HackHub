package com.nithishbhuvan.HackHub.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "events")
@Data
public class Events {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String eventName;

    // Foreign key (organizer_id) referencing User (users table)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "organizer_id", nullable = false)
    private User organizer;

    @Column(nullable = false)
    private LocalDate startDate;

    @Column(nullable = false)
    private LocalDate endDate;

    @Column(nullable = false)
    private String location;

    private String imgUrl;

    private int registers=0;

    @Column(nullable = false)
    private LocalDateTime registrationDeadline;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RegistrationStatus registrationStatus = RegistrationStatus.OPEN;

    // Comma-separated values, e.g. "AI,Web3,FinTech"
    private String tags;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String description;

    private String prizePool;

    private String eligibility;

    public enum RegistrationStatus {
        OPEN,
        CLOSED
    }
}