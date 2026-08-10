package com.xsfile.File_Service.repository;

import com.xsfile.File_Service.entity.FileEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.File;
import java.util.List;

@Repository
public interface FileRepository extends JpaRepository<FileEntity,Long> {
    boolean existsByFolderId(Long id);

    public List<FileEntity> findByFolderId(Long id);
    public List<FileEntity> findByUserId(Long userId);
    List<FileEntity> findByUserIdAndFolderIdIsNull(Long userId);
    List<FileEntity> findByUserIdAndFolderId(Long userId, Long folderId);

    @Modifying
    @Transactional
    @Query("UPDATE FileEntity f SET f.name = :name WHERE f.id = :id")
    int renameFile(@Param("id") Long id,
                     @Param("name") String name);

//    @Query("DELETE FROM FileEntity f WHERE f.id = :id")
//    int deleteById(@Param("id") Long id);

    void deleteAllByFolderId(Long folderId);
}
