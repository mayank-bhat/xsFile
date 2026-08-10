package com.xsfile.Login_Service.entity;

import com.xsfile.Login_Service.enums.UserRole;
import jakarta.persistence.*;
import lombok.Builder;

import java.time.LocalDateTime;

@Entity
@Builder
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;

    @Column(name="Name", nullable = false,length = 100, insertable = true, updatable = true)
    String name;

    //@Column(name = "Username", nullable = false, length = 15, unique = true)
    //String username;

    @Column(name="Email", nullable = false, unique = true, length = 50)
    String email;

    @Column(name="Password", nullable = false,length = 100, insertable = true, updatable = true)
    String password;

    @Column(name="Description", nullable = false,length = 1000, insertable = true, updatable = true)
    String description;

    @Column(name = "CreatedAt", nullable = false)
    LocalDateTime createdAt;

    @Enumerated(EnumType.STRING)
    @Column(name = "Role", nullable = false)
    UserRole role;


    public User(Long id, String name, String email, String password) {
        this.id = id;
        this.name = name;
        //this.username = username;
        this.email = email;
        this.password = password;
    }

    public User(String name, String email, String password, String description) {
        this.name = name;
        //this.username = username;
        this.email = email;
        this.password = password;
    }

    public User(Long id, String name,String email, String password, String description,  LocalDateTime createdAt) {
        this.id = id;
        this.name = name;
        //this.username = username;
        this.email = email;
        this.password = password;
        this.description = description;
        this.createdAt = createdAt;
    }

    public User(Long id, String name, String email, String password, String description, LocalDateTime createdAt, UserRole role) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.description = description;
        this.createdAt = createdAt;
        this.role = role;
    }

    public User() {

    }

    @PrePersist
    protected void onCreate(){
        this.createdAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public UserRole getRole() {
        return role;
    }

    public void setRole(UserRole role) {
        this.role = role;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
