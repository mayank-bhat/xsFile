package com.xsfile.File_Service.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "files")
@AllArgsConstructor @NoArgsConstructor
@Setter @Getter
public class FileEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "size", nullable = false)
    private Long size;

    @Column(name = "extension")
    private String extension;

    @Column(name = "contentType")
    private String contentType;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "modified_at", nullable = false)
    private LocalDateTime modifiedAt;

    @Column(name = "folder_id")
    private Long folderId;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    public FileEntity(String name, Long size, String extension, String contentType, LocalDateTime createdAt, LocalDateTime modifiedAt, Long folderId, Long userId) {
        this.name = name;
        this.size = size;
        this.extension = extension;
        this.contentType = contentType;
        this.createdAt = createdAt;
        this.modifiedAt = modifiedAt;
        this.folderId = folderId;
        this.userId = userId;
    }

    //    private String path;
    @PrePersist
    public void onCreate() {
        LocalDateTime now = LocalDateTime.now();
        this.createdAt = now;
    }

    @PreUpdate
    public void onUpdate() {
        this.modifiedAt = LocalDateTime.now();
    }

}
