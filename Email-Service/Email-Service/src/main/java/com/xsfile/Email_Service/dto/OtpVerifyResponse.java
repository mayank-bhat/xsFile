package com.xsfile.Email_Service.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@AllArgsConstructor @NoArgsConstructor
@Setter @Getter
public class OtpVerifyResponse {
    private String email;
    private Boolean isOtpVerified;
    private Boolean isOtpSend;
}
