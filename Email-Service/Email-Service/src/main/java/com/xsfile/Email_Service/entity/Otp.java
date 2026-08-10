package com.xsfile.Email_Service.entity;

import com.xsfile.Email_Service.enums.OtpPurpose;
import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "otps")
public class Otp {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long Id;

    @Column(name = "email", nullable = false)
    String email;

    @Column(name = "otp", nullable = false)
    String otp;

    @Enumerated(EnumType.STRING)
    @Column(name = "otp_purpose", nullable = false)
    OtpPurpose otp_purpose;

    @Column(name = "createdAt", nullable = false)
    LocalDateTime createdAt;

    @Column(name = "expiresAt", nullable = false)
    LocalDateTime expiresAt;

    @Column(name = "verified", nullable = false)
    Boolean verified;

    public Otp(){

    }

    public Otp(Long id, String email, String otp, OtpPurpose otp_purpose, LocalDateTime createdAt, LocalDateTime expiresAt, Boolean verified) {
        Id = id;
        this.email = email;
        this.otp = otp;
        this.otp_purpose = otp_purpose;
        this.createdAt = createdAt;
        this.expiresAt = expiresAt;
        this.verified = verified;
    }

    public Otp(String email, String otp, OtpPurpose otp_purpose, LocalDateTime createdAt, LocalDateTime expiresAt, Boolean verified) {
        this.email = email;
        this.otp = otp;
        this.otp_purpose = otp_purpose;
        this.createdAt = createdAt;
        this.expiresAt = expiresAt;
        this.verified = verified;
    }

    public Long getId() {
        return Id;
    }

    public void setId(Long id) {
        Id = id;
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

    public LocalDateTime getExpiresAt() {
        return expiresAt;
    }

    public void setExpiresAt(LocalDateTime expiresAt) {
        this.expiresAt = expiresAt;
    }

    public Boolean getVerified() {
        return verified;
    }

    public void setVerified(Boolean verified) {
        this.verified = verified;
    }
}

