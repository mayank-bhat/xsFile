package com.xsfile.Folder_Service.dto;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@AllArgsConstructor @NoArgsConstructor
@Setter @Getter
public class FileResponse {
    private Long id;
    private String name;
    private Long size;
    private String extension;
    private String contentType;
    private LocalDateTime createdAt;
    private LocalDateTime modifiedAt;
    private Long folderId;
    private Long userId;
}
