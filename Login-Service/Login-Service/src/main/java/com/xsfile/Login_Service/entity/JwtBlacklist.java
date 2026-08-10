package com.xsfile.Login_Service.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.util.Date;

@Entity
@Table(name = "JwtBlacklist")
public class JwtBlacklist {
    @Id
    @Column(name = "token", nullable = false, unique = true)
    String token;

    @Column(name = "expireAt", nullable = false)
    Date expireAt;

    public JwtBlacklist(){}

    public JwtBlacklist(String token, Date expireAt) {
        this.token = token;
        this.expireAt = expireAt;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public Date getExpireAt() {
        return expireAt;
    }

    public void setExpireAt(Date expireAt) {
        this.expireAt = expireAt;
    }
}
