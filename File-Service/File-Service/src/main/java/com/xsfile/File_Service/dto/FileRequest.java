package com.xsfile.File_Service.dto;

import jakarta.persistence.Column;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@AllArgsConstructor @NoArgsConstructor
@Setter @Getter
public class FileRequest {
    private Long id;
    private String name;
    private Long size;
    private String extension;
    private String contentType;
    private LocalDateTime modifiedAt;
    private Long folderId;
    private Long userId;
//    private String path;
}
