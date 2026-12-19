package com.nithishbhuvan.HackHub.Controller;

import com.nithishbhuvan.HackHub.Service.EventService;
import com.nithishbhuvan.HackHub.dto.EventResponse;
import com.nithishbhuvan.HackHub.entity.Events;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/home")
public class EventController {

    private final EventService eventService;

    @GetMapping("/events")
    public ResponseEntity<List<EventResponse>>  explore(
            @RequestParam(required = false)  Events.RegistrationStatus status,
            @RequestParam(required = false) String location,
            @RequestParam(required = false)  String tag,
            @RequestParam(required = false)  String keyword,
            @RequestParam(required = false)  String sortBy,
            @RequestParam(required = false)  String direction
            ){
        return ResponseEntity.ok(eventService.exploreEvents( status, location, tag,keyword, sortBy,direction ));
    }

    @GetMapping("/event/{id}")
    public ResponseEntity<EventResponse> getEventById(@PathVariable Long id){
        return ResponseEntity.ok(eventService.getEventById(id));
    }

}
