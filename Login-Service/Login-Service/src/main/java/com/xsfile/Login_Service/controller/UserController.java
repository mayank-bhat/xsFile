package com.xsfile.Login_Service.controller;

import com.xsfile.Login_Service.dto.UserExistResponse;
import com.xsfile.Login_Service.dto.UserPasswordUpdateRequest;
import com.xsfile.Login_Service.dto.UserRequest;
import com.xsfile.Login_Service.service.UserService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;

@RestController
@RequestMapping("/api/user")
public class UserController {

    private final UserService userService;
    private final AuthenticationManager authenticationManager;


    public UserController(UserService userService, AuthenticationManager authenticationManager) {
        this.userService = userService;
        this.authenticationManager = authenticationManager;
    }

    @PatchMapping("/update/email")
    public ResponseEntity<String> updateUserEmailByEmail(@RequestParam String oldEmail, @RequestParam String newEmail) {
        return ResponseEntity.ok(userService.updateEmailByEmail(oldEmail, newEmail));
    }

    @PatchMapping("/update/password")
    public ResponseEntity<?> updateUserPasswordByEmail(@RequestBody UserPasswordUpdateRequest userRequest) {
        try{
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            userRequest.getEmail(),
                            userRequest.getOldPassword()
                    )
            );

            userService.updatePasswordByEmail(userRequest.getEmail(),userRequest.getNewPassword());

            return ResponseEntity.ok()
                    .body(Map.of(
                            "timestamp", LocalDateTime.now(),
                            "status", HttpStatus.OK.value(),
                            "message", "Password is changed successfully."
                    ));
        }
        catch (AuthenticationException exception) {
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

    @GetMapping("/user-exist")
    public ResponseEntity<UserExistResponse> checkUserExist(@RequestParam String email){
        UserExistResponse resp = userService.checkUserExists(email);
        if(resp.getIsExist()){
            return ResponseEntity.ok(
                    resp
            );
        }

        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .body(
                        resp
                );
    }

    @PatchMapping("/update/user-basic-details")
    public ResponseEntity<UserRequest> updateUserNameAndDescription(@RequestBody UserRequest userRequest) {
        return ResponseEntity.ok(userService.updateUserNameAndDescriptionByEmail(userRequest));
    }

    @DeleteMapping("/delete/{email}")
    public void deleteUserByEmail(@PathVariable String email) {
        userService.deleteUserByEmail(email);
    }

}