package com.xsfile.File_Service.repository;

import com.xsfile.File_Service.entity.FileStorageEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FileStorageRepository extends JpaRepository<FileStorageEntity,Long> {
    void deleteAllByFolderId(Long folderId);
}
