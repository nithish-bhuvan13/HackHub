package com.nithishbhuvan.HackHub.Repository;

import com.nithishbhuvan.HackHub.entity.Events;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface EventRepository extends JpaRepository<Events, Long> {

    // 1. Filter by registration status (OPEN / CLOSED) with dynamic sorting
    List<Events> findByRegistrationStatus(Events.RegistrationStatus registrationStatus, Sort sort);

    // 2. Filter by location (case-insensitive partial match) with dynamic sorting
    List<Events> findByLocationContainingIgnoreCase(String location, Sort sort);

    // 3. Filter by a single tag inside comma-separated tags (e.g. "AI" matches "AI,Web3")
    @Query("""
            SELECT e FROM Events e
            WHERE (:status IS NULL OR e.registrationStatus = :status)
              AND (:location IS NULL OR LOWER(e.location) LIKE LOWER(CONCAT('%', CAST(:location AS string), '%')))
              AND (:tag IS NULL OR LOWER(e.tags) LIKE LOWER(CONCAT('%', CAST(:tag AS string), '%')))
              AND (
                  :keyword IS NULL
                  OR LOWER(e.eventName) LIKE LOWER(CONCAT('%', CAST(:keyword AS string), '%'))
                  OR LOWER(e.description) LIKE LOWER(CONCAT('%', CAST(:keyword AS string), '%'))
              )
            """)
    List<Events> searchAndFilterEvents(
            @Param("status") Events.RegistrationStatus status,
            @Param("location") String location,
            @Param("tag") String tag,
            @Param("keyword") String keyword,
            Sort sort
    );
}