package com.nithishbhuvan.HackHub.dto;

import com.nithishbhuvan.HackHub.entity.Role;
import lombok.Builder;
import lombok.Data;

@Builder
@Data
public class AuthResponse {
    String name;
    Role role;
    String token;
    String email;
    String msge;
}
