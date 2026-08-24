package com.xsfile.Email_Service.dto;

import com.xsfile.Email_Service.enums.OtpPurpose;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;


@AllArgsConstructor @NoArgsConstructor
@Setter @Getter
public class OtpResponse {
    private String email;
    private OtpPurpose otp_purpose;
    private LocalDateTime createdAt;
    private Boolean verified;
    private Boolean otpSend;
}
