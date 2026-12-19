package com.nithishbhuvan.HackHub.Service;

import com.nithishbhuvan.HackHub.Repository.UserRepository;
import com.nithishbhuvan.HackHub.dto.AuthResponse;
import com.nithishbhuvan.HackHub.dto.LoginRequest;
import com.nithishbhuvan.HackHub.dto.RegisterRequest;
import com.nithishbhuvan.HackHub.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthResponse register(RegisterRequest request){
        if(userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }
        User user = new User();
        user.setName(request.getName());
        user.setEmail( request.getEmail());
        user.setRole(request.getRole());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        userRepository.save(user);
        String token = jwtService.generatetoken(user);
        return AuthResponse.builder().email(user.getEmail())
                .role(user.getRole())
                .name(user.getName())
                .token(token)
                .msge("intha application-il pathivu seithathuku nandrii!").build();

    }

    public AuthResponse login(LoginRequest request){

        User user = userRepository.findByEmail(request.getEmail()).orElseThrow(() -> new RuntimeException("Ithuku munna intha email ah pathathu ila "));
        if(!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
        throw new RuntimeException("Kanna thoranthu email, password podu da");
        }
String token = jwtService.generatetoken(user);
        return AuthResponse.builder().email(user.getEmail())
                .role(user.getRole())
                .name(user.getName())
                .token(token)
                .msge("Vaanga Vaanga epdi irukinga?").
                build();
    }
}
