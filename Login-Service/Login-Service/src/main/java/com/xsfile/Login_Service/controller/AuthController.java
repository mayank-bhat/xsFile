package com.xsfile.Login_Service.controller;

import com.xsfile.Login_Service.dto.*;
import com.xsfile.Login_Service.service.JwtBlacklistService;
import com.xsfile.Login_Service.service.JwtService;
import com.xsfile.Login_Service.service.RegistrationService;
import com.xsfile.Login_Service.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;

@RestController
@RequestMapping("/auth")
public class AuthController {
    private final UserService userService;

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final JwtBlacklistService jwtBlacklistService;
    private final RegistrationService registrationService;


    AuthController(UserService userService, AuthenticationManager authenticationManager, JwtService jwtService, JwtBlacklistService jwtBlacklistService, RegistrationService registrationService){
        this.userService = userService;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.jwtBlacklistService = jwtBlacklistService;
        this.registrationService = registrationService;
    }

    @PostMapping("/register")
    public RegisterResponse reqisterUser(@Valid @RequestBody RegisterRequest registerRequest){
        return (userService.registerUser(registerRequest));
    }

    @PostMapping("/complete-registration/{email}")
    public RegisterResponse completeRegistration(@PathVariable("email") String email){
        return registrationService.completeRegistration(email);
    }

    @PostMapping("/admin/register")
    public String registerAdmin(@Valid @RequestBody RegisterRequest registerRequest){
        return (userService.registerAdmin(registerRequest));
    }

    @PostMapping("/admin/make-admin")
    public String makeAdmin(@RequestParam String email){
        return userService.makeAdmin(email);
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@Valid @RequestBody LoginRequest loginRequest){
        try{
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            loginRequest.getEmail(),
                            loginRequest.getPassword()
                    )
            );

            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            String token = jwtService.generateToken(userDetails);
            return ResponseEntity.ok(new LoginResponse(token));
        }
        catch (AuthenticationException exception){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                    .header("X-Error-Code", "UNAUTHORIZED_LOGIN_ERROR")
                    .header("Cache-Control", "no-cache")
                    .body(Map.of(
                            "timestamp", LocalDateTime.now(),
                            "status", HttpStatus.UNAUTHORIZED.value(),
                            "error", "Unauthorize Error",
                            "message", "Failed to login. Please verify and enter correct email and password or try again later."
                    ));
        }

    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpServletRequest request) {

        String authHeader = request.getHeader("Authorization");

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.badRequest()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                    .header("X-Error-Code", "LOGOUT_ERROR")
                    .header("Cache-Control", "no-cache")
                    .body(Map.of(
                            "timestamp", LocalDateTime.now(),
                            "status", HttpStatus.BAD_REQUEST.value(),
                            "error", "Logout Error",
                            "message", "Failed to logout. Delete Cookies and data or try again later."
                    ));
        }

        String token = authHeader.substring(7);
        jwtBlacklistService.addBlackListToken(token);

        return ResponseEntity.ok().build();
    }
}
