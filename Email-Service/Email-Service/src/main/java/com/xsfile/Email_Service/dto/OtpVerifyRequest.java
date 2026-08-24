package com.xsfile.Email_Service.dto;

import com.xsfile.Email_Service.enums.OtpPurpose;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@NoArgsConstructor @AllArgsConstructor
@Setter @Getter
public class OtpVerifyRequest {
    private String email;
    private String otp;
    private OtpPurpose otp_purpose;
}
