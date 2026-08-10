package com.xsfile.Folder_Service.service;

import com.xsfile.Folder_Service.client.FileClient;
import com.xsfile.Folder_Service.dto.ExplorerResponse;
import com.xsfile.Folder_Service.dto.FileResponse;
import com.xsfile.Folder_Service.dto.FolderRequest;
import com.xsfile.Folder_Service.dto.FolderResponse;
import com.xsfile.Folder_Service.entity.FolderEntity;
import com.xsfile.Folder_Service.repository.FolderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
public class FolderService {
    private final FolderRepository folderRepository;
    private final FileClient fileClient;

    public FolderService(FolderRepository folderRepository, FileClient fileClient) {
        this.folderRepository = folderRepository;
        this.fileClient = fileClient;
    }

    public Map<String,Object> createFolder(FolderRequest request) {
        try {

            if(request.getUserId() == null || request.getName() == null){
                throw new Exception();
            }
            Long parentId = request.getParentId() != null ?
                    request.getParentId() : null;

            FolderEntity newFolder = new FolderEntity(
                    System.currentTimeMillis(),
                    request.getName(),
                    parentId,
                    LocalDateTime.now(),
                    LocalDateTime.now(),
                    request.getUserId(),
                    request.getPassword());

            FolderEntity saved = folderRepository.save(newFolder);
            return Map.of("Success", true, "folder", saved);
        } catch (Exception e) {
            return Map.of("Success", false, "error", e.getMessage());
        }
    }

    public boolean renameFolder(Long folderId, String oldName, String newName){
        FolderEntity folder = folderRepository.findById(folderId)
                .orElse(null);
        if(folder != null && newName != null && (!oldName.trim().equals(newName.trim()))){
            if(folderRepository.renameFolder(folder.getId(), newName) > 0) {
                return true;
            }
        }

        return false;
    }

    @Transactional
    public boolean deleteFolder(Long id){
        System.out.println("Reached to : Folder Service : deleteFolder");
        if(folderRepository.existsById(id)){
            System.out.println("Reached to : Folder Service : deleteFolder : if condition");
            deleteFolderRecursively(id);
            return true;
        }
        return false;
    }

    public void deleteFolderRecursively(Long folderId) {
        // 1. Find and delete all subfolders recursively
        List<FolderEntity> childFolders = folderRepository.findByParentId(folderId);
        for (FolderEntity child : childFolders) {
            System.out.println("Reached to : Folder Service : deleteFolderRecursively");
            deleteFolderRecursively(child.getId());
        }
        fileClient.deleteFilesByFolderId(folderId);
        folderRepository.deleteById(folderId);
    }

    public List<FolderResponse> getUnassignedFoldersByUserId(Long userId){
        List<FolderEntity> allFolders = folderRepository.findByUserIdAndParentIdIsNull(userId);

        if(!allFolders.isEmpty()){
            return allFolders.stream()
                    .map(folder->
                        new FolderResponse(
                            folder.getId(),
                            folder.getName(),
                            folder.getParentId(),
                            folder.getCreatedAt(),
                            folder.getModifiedAt(),
                            folder.getUserId()
                    ))
                    .toList();
        }
        return null;
    }

    public ExplorerResponse getUnassignedFoldersAndFilesByUserId(Long userId){
        List<FolderEntity> folderEntityList = folderRepository.findByUserIdAndParentIdIsNull(userId);
        List<FileResponse> allfiles = fileClient.getUnassignedFilesByUserId(userId);

        if(!folderEntityList.isEmpty() || !allfiles.isEmpty()){
            List<FolderResponse> allFolders = folderEntityList.stream()
                    .map(folder-> new FolderResponse(
                            folder.getId(),
                            folder.getName(),
                            folder.getParentId(),
                            folder.getCreatedAt(),
                            folder.getModifiedAt(),
                            folder.getUserId()
                    )).toList();

            return new ExplorerResponse(allFolders,allfiles);
        }

        return null;
    }
    public FolderResponse getFolderById(Long id)
    {
        FolderEntity folderEntity = folderRepository.findById(id)
                .orElse(null);

        if(folderEntity != null) {
            FolderResponse folderResponse = new FolderResponse(
                    folderEntity.getId(),
                    folderEntity.getName(),
                    folderEntity.getParentId(),
                    folderEntity.getCreatedAt(),
                    folderEntity.getModifiedAt(),
                    folderEntity.getUserId()
            );

            return folderResponse;
        }

        return null;
    }

    public List<FolderResponse> getFoldersByParentId(Long parentId){
        List<FolderEntity> folders= folderRepository.findByParentId(parentId);

        if(!folders.isEmpty()){
            return folders.stream()
                    .map(folder -> new FolderResponse(
                            folder.getId(),
                            folder.getName(),
                            folder.getParentId(),
                            folder.getCreatedAt(),
                            folder.getModifiedAt(),
                            folder.getUserId()
                    )).toList();
        }

        return null;
    }
}
