package com.xsfile.Folder_Service.service;

import com.xsfile.Folder_Service.client.FileClient;
import com.xsfile.Folder_Service.dto.ExplorerResponse;
import com.xsfile.Folder_Service.dto.FileResponse;
import com.xsfile.Folder_Service.dto.FolderRequest;
import com.xsfile.Folder_Service.dto.FolderResponse;
import com.xsfile.Folder_Service.entity.FolderEntity;
import com.xsfile.Folder_Service.repository.FolderRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
public class FolderService {
    private final FolderRepository folderRepository;
    private final FileClient fileClient;
    private final PasswordEncoder passwordEncoder;

    public FolderService(FolderRepository folderRepository, FileClient fileClient, PasswordEncoder passwordEncoder) {
        this.folderRepository = folderRepository;
        this.fileClient = fileClient;
        this.passwordEncoder = passwordEncoder;
    }

    public Map<String, Object> createFolder(FolderRequest request) {

        try {

            if (request.getUserId() == null ||
                    request.getName() == null ||
                    request.getName().isBlank()) {

                return Map.of(
                        "success", false,
                        "error", "Folder name is required"
                );
            }

            Long parentId = request.getParentId();

            String encodedPassword = null;

            boolean locked = false;

            if (request.getPassword() != null &&
                    !request.getPassword().isBlank()) {

                encodedPassword =
                        passwordEncoder.encode(request.getPassword());

                locked = true;
            }

            FolderEntity folder = new FolderEntity(
                    System.currentTimeMillis(),
                    request.getName().trim(),
                    parentId,
                    LocalDateTime.now(),
                    LocalDateTime.now(),
                    request.getUserId(),
                    encodedPassword,
                    locked
            );

            FolderEntity saved =
                    folderRepository.save(folder);

            return Map.of(
                    "success", true,
                    "folder", saved
            );

        } catch (Exception e) {

            return Map.of(
                    "success", false,
                    "error", e.getMessage()
            );
        }
    }

    private FolderResponse mapToFolderResponse(FolderEntity folder) {

        return new FolderResponse(
                folder.getId(),
                folder.getName(),
                folder.getParentId(),
                folder.getCreatedAt(),
                folder.getModifiedAt(),
                folder.getUserId(),
                folder.getPassword() != null &&
                        !folder.getPassword().isBlank()
        );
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

    public boolean verifyFolderPassword(Long folderId, String password) {

        FolderEntity folder = folderRepository.findById(folderId)
                .orElse(null);

        if (folder == null) {
            return false;
        }

        if (folder.getPassword() == null ||
                folder.getPassword().isBlank()) {
            return true;
        }

        return passwordEncoder.matches(password,folder.getPassword());
    }

    public Map<String, Object> setOrChangePassword(
            Long folderId,
            String currentPassword,
            String newPassword) {

        FolderEntity folder = folderRepository
                .findById(folderId)
                .orElse(null);

        if (folder == null) {

            return Map.of(
                    "success", false,
                    "error", "FOLDER_NOT_FOUND"
            );
        }

        if (newPassword == null ||
                newPassword.isBlank()) {

            return Map.of(
                    "success", false,
                    "error", "NEW_PASSWORD_REQUIRED"
            );
        }

        /*
         * If folder already has a password,
         * current password must be verified.
         */
        if (folder.getPassword() != null) {

            if (currentPassword == null ||
                    currentPassword.isBlank()) {

                return Map.of(
                        "success", false,
                        "error", "CURRENT_PASSWORD_REQUIRED"
                );
            }

            boolean valid = passwordEncoder.matches(
                    currentPassword,
                    folder.getPassword()
            );

            if (!valid) {

                return Map.of(
                        "success", false,
                        "error", "INVALID_CURRENT_PASSWORD"
                );
            }
        }

        String encodedPassword =
                passwordEncoder.encode(newPassword);

        folder.setPassword(encodedPassword);

        /*
         * Setting a password does not automatically
         * mean the folder is locked.
         */
        folder.setLocked(false);

        folder.setModifiedAt(LocalDateTime.now());

        folderRepository.save(folder);

        return Map.of(
                "success", true,
                "message", "Folder password updated successfully."
        );
    }


    public Map<String, Object> lockFolder(
            Long folderId,
            String password) {

        FolderEntity folder = folderRepository
                .findById(folderId)
                .orElse(null);

        if (folder == null) {

            return Map.of(
                    "success", false,
                    "error", "FOLDER_NOT_FOUND"
            );
        }

        if (folder.getPassword() == null) {

            return Map.of(
                    "success", false,
                    "error", "PASSWORD_NOT_SET",
                    "message",
                    "Set a folder password before locking it."
            );
        }

        if (password == null ||
                password.isBlank()) {

            return Map.of(
                    "success", false,
                    "error", "PASSWORD_REQUIRED"
            );
        }

        boolean valid = passwordEncoder.matches(
                password,
                folder.getPassword()
        );

        if (!valid) {

            return Map.of(
                    "success", false,
                    "error", "INVALID_PASSWORD"
            );
        }

        folder.setLocked(true);
        folder.setModifiedAt(LocalDateTime.now());

        folderRepository.save(folder);

        return Map.of(
                "success", true,
                "message", "Folder locked successfully."
        );
    }

    public Map<String, Object> unlockFolder(
            Long folderId,
            String password) {

        FolderEntity folder = folderRepository
                .findById(folderId)
                .orElse(null);

        if (folder == null) {

            return Map.of(
                    "success", false,
                    "error", "FOLDER_NOT_FOUND"
            );
        }

        if (folder.getPassword() == null) {

            return Map.of(
                    "success", false,
                    "error", "PASSWORD_NOT_SET"
            );
        }

        if (password == null ||
                password.isBlank()) {

            return Map.of(
                    "success", false,
                    "error", "PASSWORD_REQUIRED"
            );
        }

        boolean valid = passwordEncoder.matches(
                password,
                folder.getPassword()
        );

        if (!valid) {

            return Map.of(
                    "success", false,
                    "error", "INVALID_PASSWORD"
            );
        }

        folder.setLocked(false);
        folder.setModifiedAt(LocalDateTime.now());

        folderRepository.save(folder);

        return Map.of(
                "success", true,
                "message", "Folder unlocked successfully."
        );
    }

    public Map<String, Object> removePassword(
            Long folderId,
            String currentPassword) {

        FolderEntity folder = folderRepository
                .findById(folderId)
                .orElse(null);

        if (folder == null) {

            return Map.of(
                    "success", false,
                    "error", "FOLDER_NOT_FOUND"
            );
        }

        if (folder.getPassword() == null) {

            return Map.of(
                    "success", false,
                    "error", "PASSWORD_NOT_SET"
            );
        }

        if (currentPassword == null ||
                currentPassword.isBlank()) {

            return Map.of(
                    "success", false,
                    "error", "CURRENT_PASSWORD_REQUIRED"
            );
        }

        boolean valid = passwordEncoder.matches(
                currentPassword,
                folder.getPassword()
        );

        if (!valid) {

            return Map.of(
                    "success", false,
                    "error", "INVALID_CURRENT_PASSWORD"
            );
        }

        folder.setPassword(null);

        /*
         * Password removed means folder
         * cannot remain locked.
         */
        folder.setLocked(false);

        folder.setModifiedAt(LocalDateTime.now());

        folderRepository.save(folder);

        return Map.of(
                "success", true,
                "message", "Folder password removed successfully."
        );
    }

    public List<FolderResponse> getUnassignedFoldersByUserId(Long userId){
        List<FolderEntity> allFolders = folderRepository.findByUserIdAndParentIdIsNull(userId);

        if(!allFolders.isEmpty()){
            return allFolders.stream()
                    .map(this::mapToFolderResponse)
                    .toList();
        }
        return null;
    }

    public ExplorerResponse getUnassignedFoldersAndFilesByUserId(Long userId){
        List<FolderEntity> folderEntityList = folderRepository.findByUserIdAndParentIdIsNull(userId);
        List<FileResponse> allfiles = fileClient.getUnassignedFilesByUserId(userId);

        if(!folderEntityList.isEmpty() || !allfiles.isEmpty()){
            List<FolderResponse> allFolders = folderEntityList.stream()
                    .map(this::mapToFolderResponse)
                    .toList();

            return new ExplorerResponse(allFolders,allfiles);
        }

        return null;
    }

    public FolderResponse getFolderById(Long id)
    {
        FolderEntity folderEntity = folderRepository.findById(id)
                .orElse(null);

        if(folderEntity != null) {
            return mapToFolderResponse(folderEntity);
        }

        return null;
    }

    public List<FolderResponse> getFoldersByParentId(Long parentId){
        List<FolderEntity> folders= folderRepository.findByParentId(parentId);

        if(!folders.isEmpty()){
            return folders.stream()
                    .map(this::mapToFolderResponse)
                    .toList();
        }

        return null;
    }

    public ExplorerResponse getFolderContents(Long folderId) {

        List<FolderEntity> childFolders = folderRepository.findByParentId(folderId);

        List<FileResponse> files = fileClient.getFilesByFolder(folderId);

        List<FolderResponse> folders =
                childFolders.stream()
                        .map(this::mapToFolderResponse)
                        .toList();

        return new ExplorerResponse(
                folders,
                files != null ? files : List.of()
        );
    }
}
