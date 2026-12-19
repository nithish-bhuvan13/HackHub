package com.nithishbhuvan.HackHub.Controller;


import com.nithishbhuvan.HackHub.Service.AuthService;
import com.nithishbhuvan.HackHub.dto.AuthResponse;
import com.nithishbhuvan.HackHub.dto.LoginRequest;
import com.nithishbhuvan.HackHub.dto.RegisterRequest;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse>  register(@RequestBody RegisterRequest request){

        return ResponseEntity.ok( authService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request){
        return ResponseEntity.ok(authService.login(request));
    }

}
