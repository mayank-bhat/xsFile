package com.xsfile.Email_Service.dto;

import com.xsfile.Email_Service.enums.OtpPurpose;

import java.time.LocalDateTime;

public class OtpResponse {
    private String email;
    private String otp;
    private OtpPurpose otp_purpose;
    private LocalDateTime createdAt;
    private Boolean verified;
    private Boolean otpSend;

    public OtpResponse(){

    }

    public OtpResponse(String email, String otp, OtpPurpose otp_purpose, LocalDateTime createdAt, Boolean verified, Boolean otpSend) {
        this.email = email;
        this.otp = otp;
        this.otp_purpose = otp_purpose;
        this.createdAt = createdAt;
        this.verified = verified;
        this.otpSend = otpSend;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getOtp() {
        return otp;
    }

    public void setOtp(String otp) {
        this.otp = otp;
    }

    public OtpPurpose getOtp_purpose() {
        return otp_purpose;
    }

    public void setOtp_purpose(OtpPurpose otp_purpose) {
        this.otp_purpose = otp_purpose;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public Boolean getVerified() {
        return verified;
    }

    public void setVerified(Boolean verified) {
        this.verified = verified;
    }

    public Boolean getOtpSend() {
        return otpSend;
    }

    public void setOtpSend(Boolean otpSend) {
        this.otpSend = otpSend;
    }

}
