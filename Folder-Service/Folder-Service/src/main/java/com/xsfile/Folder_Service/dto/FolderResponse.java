package com.xsfile.Folder_Service.dto;

import lombok.*;

import java.time.LocalDateTime;


@Builder
@NoArgsConstructor @AllArgsConstructor
@Setter @Getter
public class FolderResponse {
    private Long id;
    private String name;
    private Long parentId;
    private LocalDateTime createdAt;
    private LocalDateTime modifiedAt;
    private Long userId;
    private boolean locked;
}
