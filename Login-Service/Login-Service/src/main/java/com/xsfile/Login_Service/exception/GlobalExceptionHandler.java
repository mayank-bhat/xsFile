package com.xsfile.Login_Service.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler
    public ResponseEntity<Map<String,Object>> handleRuntimeException(RuntimeException ex){
        Map<String, Object> error = new HashMap<>();
        error.put("Timestamp", LocalDateTime.now());
        error.put("Message",ex.getMessage());
        error.put("Status", HttpStatus.BAD_REQUEST.value());
        return ResponseEntity.badRequest().body(error);
    }

    @ExceptionHandler
    public ResponseEntity<Map<String,Object>> handleBadCredentialException(BadCredentialsException ex){
        Map<String, Object> error = new HashMap<>();
        error.put("Timestamp", LocalDateTime.now());
        error.put("Message","Invalid Credential : "+ex.getMessage());
        error.put("Status", HttpStatus.UNAUTHORIZED.value());
        return ResponseEntity.badRequest().body(error);
    }

    @ExceptionHandler(InvalidEmailOrPassword.class)
    public ResponseEntity<Map<String,Object>> handleInvalidEmailOrPasswordException(InvalidEmailOrPassword ex){
        Map<String, Object> error = new HashMap<>();
        error.put("Timestamp", LocalDateTime.now());
        error.put("Message","Invalid Credential : "+ex.getMessage());
        error.put("Status", HttpStatus.UNAUTHORIZED.value());
        return ResponseEntity.badRequest().body(error);
    }

    @ExceptionHandler(UserAlreadyExistsException.class)
    public ResponseEntity<Map<String,Object>> handleUserAlreadyExistsException(UserAlreadyExistsException ex){
        Map<String, Object> error = new HashMap<>();
        error.put("Timestamp", LocalDateTime.now());
        error.put("Message",ex.getMessage());
        error.put("Status", HttpStatus.CONFLICT.value());
        return ResponseEntity.badRequest().body(error);
    }

    @ExceptionHandler(UserNotExistsException.class)
    public ResponseEntity<Map<String,Object>> handleUserNotExistsException(UserNotExistsException ex){
        Map<String, Object> error = new HashMap<>();
        error.put("Timestamp", LocalDateTime.now());
        error.put("Message","User Not Found : "+ex.getMessage());
        error.put("Status", HttpStatus.NOT_FOUND.value());
        return ResponseEntity.badRequest().body(error);
    }

    @ExceptionHandler(MailSendingException.class)
    public ResponseEntity<Map<String,Object>> handleMailSendingException(MailSendingException ex){
        Map<String, Object> error = new HashMap<>();
        error.put("Timestamp", LocalDateTime.now());
        error.put("Message","User Not Found : "+ex.getMessage());
        error.put("Status", HttpStatus.BAD_REQUEST.value());
        return ResponseEntity.badRequest().body(error);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String,Object>> handleException(Exception ex){
        Map<String, Object> error = new HashMap<>();
        error.put("Timestamp", LocalDateTime.now());
        error.put("Message","Something Went Wrong : "+ex.getMessage());
        error.put("Status", HttpStatus.INTERNAL_SERVER_ERROR.value());
        return ResponseEntity.badRequest().body(error);
    }
}
