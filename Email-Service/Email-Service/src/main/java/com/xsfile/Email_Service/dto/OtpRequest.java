package com.xsfile.Email_Service.dto;

import com.xsfile.Email_Service.enums.OtpPurpose;

public class OtpRequest {
    private String email;
    private OtpPurpose otp_purpose;

    public OtpRequest(String email, OtpPurpose otp_purpose) {
        this.email = email;
        this.otp_purpose = otp_purpose;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setOtp_purpose(OtpPurpose otp_purpose) {
        this.otp_purpose = otp_purpose;
    }

    public String getEmail() {
        return email;
    }

    public OtpPurpose getOtp_purpose() {
        return otp_purpose;
    }
}
