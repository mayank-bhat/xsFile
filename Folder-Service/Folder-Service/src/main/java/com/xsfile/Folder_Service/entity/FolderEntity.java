package com.xsfile.Folder_Service.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name="folders")
@NoArgsConstructor @AllArgsConstructor
@Setter @Getter
public class FolderEntity {
    @Id
    private Long id;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "parentId", nullable = true)
    private Long parentId;

    @Column(name = "createdAt", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "modifiedAt", nullable = false)
    private LocalDateTime modifiedAt;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "password", nullable = true)
    private String password;

    @Column(name = "locked", nullable = false)
    private boolean locked;
}
