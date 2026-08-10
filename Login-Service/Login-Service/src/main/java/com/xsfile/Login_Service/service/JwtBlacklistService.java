package com.xsfile.Login_Service.service;

import com.xsfile.Login_Service.entity.JwtBlacklist;
import com.xsfile.Login_Service.repository.JwtBlackListRepository;
import org.springframework.stereotype.Service;

import java.util.Date;

@Service
public class JwtBlacklistService {
    private final JwtBlackListRepository jwtBlackListRepository;
    private final JwtService jwtService;

    public JwtBlacklistService(JwtBlackListRepository jwtBlackListRepository, JwtService jwtService) {
        this.jwtBlackListRepository = jwtBlackListRepository;
        this.jwtService = jwtService;
    }

    public boolean isTokenExisit(String token){
        return jwtBlackListRepository.existsByToken(token);
    }

    public void addBlackListToken(String token){
        jwtBlackListRepository.save(new JwtBlacklist(token, jwtService.getTokenExpiration(token)));
    }

    public long deleteExpiredToken(){
        return jwtBlackListRepository.deleteByExpireAtBefore(new Date(System.currentTimeMillis()));
    }
}
