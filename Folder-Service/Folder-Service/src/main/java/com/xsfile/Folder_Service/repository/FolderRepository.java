package com.xsfile.Folder_Service.repository;

import com.xsfile.Folder_Service.entity.FolderEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Repository
public interface FolderRepository extends JpaRepository<FolderEntity,Long> {
    List<FolderEntity> findByParentId(Long parentId);
    List<FolderEntity> findByUserId(Long userId);
    List<FolderEntity> findByUserIdAndParentIdIsNull(Long userId);

    @Modifying
    @Transactional
    @Query("UPDATE FolderEntity f SET f.name = :name WHERE f.id = :id")
    int renameFolder(@Param("id") Long id,
                     @Param("name") String name);
}
