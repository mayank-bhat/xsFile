package com.xsfile.Login_Service.repository;

import com.xsfile.Login_Service.entity.JwtBlacklist;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;

public interface JwtBlackListRepository extends JpaRepository<JwtBlacklist,String> {
    boolean existsByToken(String token);

    @Transactional
    long deleteByExpireAtBefore(Date date);
}
