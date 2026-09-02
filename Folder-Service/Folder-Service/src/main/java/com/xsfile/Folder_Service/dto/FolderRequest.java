package com.xsfile.Folder_Service.dto;

import jakarta.persistence.Column;
import lombok.*;

import java.time.LocalDateTime;

@NoArgsConstructor @AllArgsConstructor
@Setter @Getter
@Builder
public class FolderRequest {
    private Long id;
    private String name;
    private Long parentId;
    private LocalDateTime modifiedAt;
    private Long userId;
    private String password;
    private boolean locked;
}
