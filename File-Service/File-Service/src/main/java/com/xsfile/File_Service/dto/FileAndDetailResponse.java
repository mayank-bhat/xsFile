package com.xsfile.File_Service.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
public class FileAndDetailResponse {
    private Long id;
    private String name;
    private Long size;
    private byte[] data;
    private String extension;
    private String contentType;
    private LocalDateTime createdAt;
    private LocalDateTime modifiedAt;
    private Long folderId;
    private Long userId;
}
