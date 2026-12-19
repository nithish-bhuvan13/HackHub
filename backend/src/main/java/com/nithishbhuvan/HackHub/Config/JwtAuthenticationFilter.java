package com.nithishbhuvan.HackHub.Config;

import com.nithishbhuvan.HackHub.Service.JwtService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.NonNull;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;


// JWT FILTER IS LIKE bouncer in the movie theater
//roles :
// check if he have the ticket(TOKEN)
//      yes  ->
//           checks if it valid using ticket scanner(JWT FILTER)
//                  Yes -> can enter and tells to sit in right seat using the rule book
//                         (meaning: what pages he can access using SECURITY CONFIG)
//                  No -> leave
//       no  ->
//            can roam anywhere except where ticket(token) is needed.

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter  extends OncePerRequestFilter{
    public final JwtService jwtService;
    private final UserDetailsService userDetailsService;

    @Override
    protected void doFilterInternal(
            @NonNull HttpServletRequest request, @NonNull HttpServletResponse response, @NonNull FilterChain filterChain) throws ServletException, IOException{
            final String authHeader = request.getHeader("Authorization");

            //No token? let him go
            if(authHeader == null || !authHeader.startsWith("Bearer ")){
              filterChain.doFilter(request,response);
              return;
            }

            //Have token? remove the unwanted piece which is bearer and only consider the ticket(TOKEN)
        final String reqToken = authHeader.substring(7);
            final String userEmail = jwtService.extractEmail(reqToken);

            //checks if email exists
            //    -> yes? checks if it is authenticated
            //              -> yes? let him pass
            // if email is not exists -> let him pass
            if(userEmail != null && SecurityContextHolder.getContext().getAuthentication() == null){
                UserDetails userDetails = this.userDetailsService.loadUserByUsername(userEmail);

                if(jwtService.isTokenValid(reqToken , userDetails)) {
                    UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
                            userDetails, null, userDetails.getAuthorities());
                    authToken.setDetails(new WebAuthenticationDetailsSource());

                    SecurityContextHolder.getContext().setAuthentication(authToken);
                }
            }
            filterChain.doFilter(request, response);
    }
}
