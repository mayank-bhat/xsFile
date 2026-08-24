package com.xsfile.Email_Service.dto;

import com.xsfile.Email_Service.enums.OtpPurpose;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@AllArgsConstructor
@NoArgsConstructor
@Setter
@Getter
public class OtpRequest {
    private String email;
    private OtpPurpose otp_purpose;
}
