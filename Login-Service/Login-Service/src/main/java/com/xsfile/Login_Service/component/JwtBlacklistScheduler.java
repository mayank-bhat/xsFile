package com.xsfile.Login_Service.component;

import com.xsfile.Login_Service.service.JwtBlacklistService;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class JwtBlacklistScheduler {
    private final JwtBlacklistService jwtBlacklistService;

    public JwtBlacklistScheduler(JwtBlacklistService jwtBlacklistService) {
        this.jwtBlacklistService = jwtBlacklistService;
    }

    @Scheduled(fixedRate = 60000)
    public void deleteExpiredToken(){
        jwtBlacklistService.deleteExpiredToken();
    }
}
