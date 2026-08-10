package com.xsfile.File_Service.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "file_storage")
@AllArgsConstructor @NoArgsConstructor
@Setter @Getter
public class FileStorageEntity {
    @Id
    private Long id;

    @Lob
    @Column(columnDefinition = "LONGBLOB")
    private byte[] data;

    @Column(name = "folder_id")
    private Long folderId;
}