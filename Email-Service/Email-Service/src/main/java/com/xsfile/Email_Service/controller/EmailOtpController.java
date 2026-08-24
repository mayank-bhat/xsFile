package com.xsfile.Email_Service.controller;

import com.xsfile.Email_Service.dto.OtpRequest;
import com.xsfile.Email_Service.dto.OtpVerifyRequest;
import com.xsfile.Email_Service.dto.OtpVerifyResponse;
import com.xsfile.Email_Service.service.OtpService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/otp")
public class EmailOtpController {

    private final OtpService otpService;

    public EmailOtpController(OtpService otpService) {
        this.otpService = otpService;
    }

    @PostMapping("/register-verification")
    public ResponseEntity<?> sendRegisterEmailVerificationOtp(@RequestBody OtpRequest otpRequest){
        return(ResponseEntity.ok(otpService.sendRegisterEmailVerificationOtp(otpRequest)));
    }

    @PostMapping("/verify-otp")
    public ResponseEntity<OtpVerifyResponse> verifyOtp(@RequestBody OtpVerifyRequest request){
        return ResponseEntity.ok(
                otpService.verifyOtp(request)
        );
    }

    @PostMapping("/two-step-verification")
    public ResponseEntity<?> sendLogin2FAOtp(@RequestBody OtpRequest otpRequest){
        return otpService.sendLogin2FAOtp(otpRequest);
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<?> sendForgotPasswordOtp(@RequestBody OtpRequest otpRequest){
        return otpService.sendForgotPasswordOtp(otpRequest);
    }

    @PostMapping("/change/email")
    public ResponseEntity<?> sendVerifyEmailOtp(@RequestBody OtpRequest otpRequest){
        return otpService.sendVerifyEmailOtp(otpRequest);
    }

    @PostMapping("/change/password")
    public ResponseEntity<?> sendChangePasswordOtp(@RequestBody OtpRequest otpRequest){
        return otpService.sendChangePasswordOtp(otpRequest);
    }

    @PostMapping("/delete-account")
    public ResponseEntity<?> sendDeleteAccountOtp(@RequestBody OtpRequest otpRequest){
        return otpService.sendDeleteAccountOtp(otpRequest);
    }

    @PostMapping("/file-download")
    public ResponseEntity<?> sendFileDownloadOtp(@RequestBody OtpRequest otpRequest){
        return otpService.sendFileDownloadOtp(otpRequest);
    }

}