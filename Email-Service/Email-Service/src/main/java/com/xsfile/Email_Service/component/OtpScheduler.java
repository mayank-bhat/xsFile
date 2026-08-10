package com.xsfile.Email_Service.component;

import com.xsfile.Email_Service.service.OtpService;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class OtpScheduler {
    private final OtpService otpService;

    public OtpScheduler(OtpService otpService) {
        this.otpService = otpService;
    }


    @Scheduled(fixedRate = 60000)
    public void deleteExpiredOtps(){
        otpService.deleteExpiredOtp();
    }
}
