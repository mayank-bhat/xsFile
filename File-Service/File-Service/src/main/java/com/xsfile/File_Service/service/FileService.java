package com.xsfile.File_Service.service;

import com.xsfile.File_Service.dto.FileAndDetailResponse;
import com.xsfile.File_Service.dto.FileRequest;
import com.xsfile.File_Service.dto.FileResponse;
import com.xsfile.File_Service.entity.FileEntity;
import com.xsfile.File_Service.entity.FileStorageEntity;
import com.xsfile.File_Service.repository.FileRepository;
import com.xsfile.File_Service.repository.FileStorageRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class FileService {
    private final FileRepository fileRepository;
    private final FileStorageRepository fileStorageRepository;
    private final String UPLOAD_DIR = "uploads";

    public FileService(FileRepository fileRepository, FileStorageRepository fileStorageRepository) {
        this.fileRepository = fileRepository;
        this.fileStorageRepository = fileStorageRepository;
    }

    public List<FileResponse> getAllFiles()
    {
        List<FileEntity> fileList = fileRepository.findAll();
        if(fileList.isEmpty()){
           return null;
        }

        return fileList.stream()
                .map(file->
                        new FileResponse(
                                file.getId(),
                                file.getName(),
                                file.getSize(),
                                file.getExtension(),
                                file.getContentType(),
                                file.getCreatedAt(),
                                file.getModifiedAt(),
                                file.getFolderId(),
                                file.getUserId()
                        )).toList();
    }

    public List<FileResponse> getFilesByUserId(Long userId)
    {
        List<FileEntity> fileList = fileRepository.findByUserId(userId);
        if(fileList.isEmpty()){
            return null;
        }

        return fileList.stream()
                .map(file->
                        new FileResponse(
                                file.getId(),
                                file.getName(),
                                file.getSize(),
                                file.getExtension(),
                                file.getContentType(),
                                file.getCreatedAt(),
                                file.getModifiedAt(),
                                file.getFolderId(),
                                file.getUserId()
                        )).toList();
    }
    public FileResponse getFileById(Long id){
        FileEntity file = fileRepository.findById(id)
                .orElse(null);

        if(file == null){
            return null;
        }

        return new FileResponse(
                file.getId(),
                file.getName(),
                file.getSize(),
                file.getExtension(),
                file.getContentType(),
                file.getCreatedAt(),
                file.getModifiedAt(),
                file.getFolderId(),
                file.getUserId()
        );
    }

    public List<FileResponse> getFilesByFolder(@PathVariable Long folderId){
        List<FileEntity> fileEntityList = fileRepository.findByFolderId(folderId);
        if(fileEntityList.isEmpty()){
           return null;
        }

        return fileEntityList.stream()
                .map( file -> new FileResponse(
                        file.getId(),
                        file.getName(),
                        file.getSize(),
                        file.getExtension(),
                        file.getContentType(),
                        file.getCreatedAt(),
                        file.getModifiedAt(),
                        file.getFolderId(),
                        file.getUserId()
                        )

                ).toList();
    }

    public List<FileResponse> getUnassignedFilesByUserId(Long userId){
        List<FileEntity> files = fileRepository.findByUserIdAndFolderIdIsNull(userId);
        // Always return the mapped list (if empty, it safely returns [])
        return files.stream()
                .map(file -> new FileResponse(
                        file.getId(),
                        file.getName(),
                        file.getSize(),
                        file.getExtension(),
                        file.getContentType(),
                        file.getCreatedAt(),
                        file.getModifiedAt(),
                        file.getFolderId(),
                        file.getUserId()
                ))
                .toList();
    }

    @GetMapping("/assigned/user/{userId}")
    public List<FileResponse> getAssignedFilesByUserId(@RequestParam Long userId, @RequestParam Long folderId){
        return fileRepository.findByUserIdAndFolderId(userId, folderId).stream()
                .map(file -> new FileResponse(
                        file.getId(),
                        file.getName(),
                        file.getSize(),
                        file.getExtension(),
                        file.getContentType(),
                        file.getCreatedAt(),
                        file.getModifiedAt(),
                        file.getFolderId(),
                        file.getUserId()
                ))
                .toList();
    }

    @Transactional
    public FileResponse uploadFile(FileRequest request, MultipartFile file) throws IOException
    {
        String originalName = StringUtils.cleanPath(file.getOriginalFilename());
        extractFileDetails(request, originalName);
        LocalDateTime createdAt = LocalDateTime.now();

        FileEntity entity = new FileEntity(
                System.currentTimeMillis(),
                request.getName(),
                file.getSize(),
                request.getExtension(),
                Optional.ofNullable(file.getContentType())
                        .orElse("application/octet-stream"),
                createdAt,
                createdAt,
                request.getFolderId(),
                request.getUserId()
        );

        fileRepository.save(entity);
        fileStorageRepository.save(
                new FileStorageEntity(entity.getId(),
                        file.getBytes(),
                        entity.getFolderId())
        );

        return new FileResponse(
                entity.getId(),
                entity.getName(),
                entity.getSize(),
                entity.getExtension(),
                entity.getContentType(),
                entity.getCreatedAt(),
                entity.getModifiedAt(),
                entity.getFolderId(),
                entity.getUserId()
        );
    }

    private void extractFileDetails(FileRequest request, String fileName) {

        if (fileName == null || fileName.isBlank()) {
            return;
        }

        fileName = StringUtils.cleanPath(fileName);
        int index = fileName.lastIndexOf('.');

        if (index > 0) {
            request.setName(fileName.substring(0, index));
            request.setExtension(fileName.substring(index + 1));
        } else {
            request.setName(fileName);
            request.setExtension("");
        }
    }

    public FileAndDetailResponse downloadFile(Long id){
        FileEntity fileEntity = fileRepository.findById(id)
                .orElse(null);
        FileStorageEntity file = fileStorageRepository.findById(id)
                .orElse(null);

        if(fileEntity == null || file == null){
            return null;
        }

//            Path filePath = Paths.get(UPLOAD_DIR,id.toString(),file.getName());
//            if(!Files.exists(filePath)){
//                return ResponseEntity.noContent().build();
//            }
//
//            byte[] fileContent = Files.readAllBytes(filePath);

        return new FileAndDetailResponse(
                fileEntity.getId(),
                fileEntity.getName(),
                fileEntity.getSize(),
                file.getData(),
                fileEntity.getCreatedAt(),
                fileEntity.getModifiedAt(),
                fileEntity.getFolderId(),
                fileEntity.getUserId()
        );
    }

    public boolean renameFile(Long fileId, String oldName, String newName){
        if(oldName.trim().equals(newName.trim())){
            return true;
        }


        FileEntity file = fileRepository.findById(fileId)
                .orElse(null);
        if(file != null && newName != null && (!oldName.trim().equals(newName.trim()))){
            return fileRepository.renameFile(file.getId(), newName) > 0;
        }
        return false;
    }


    public boolean deleteFile(Long id){
        if(fileRepository.existsById(id) || fileStorageRepository.existsById(id)){
            fileRepository.deleteById(id);
            fileStorageRepository.deleteById(id);
            return true;
        }
        return false;
    }

    @Transactional
    public void deleteFilesByFolderId(Long id){
        System.out.println("Reached to : File controller : /get-all-files");
        fileRepository.deleteAllByFolderId(id);
        fileStorageRepository.deleteAllByFolderId(id);
    }



//    public Map<String, Object> uploadFile(@RequestParam("name") String name,
//                                          @RequestParam("folderId") Long folderId,
//                                          @RequestParam("file") MultipartFile file){
//        try {
//            long fileSize = file.getSize();
//            String fileName = StringUtils.cleanPath(file.getOriginalFilename());
//            FileEntity newFile = new FileEntity();
//            newFile.setId(System.currentTimeMillis());
//            newFile.setName(fileName!=null?fileName:name);
//            newFile.setFolderId(folderId);
        //newFile.setPath("/files/"+newFile.getId());

        //save file in system's file system
        //String uploadDirPath = UPLOAD_DIR+ File.separator+newFile.getPath();
//            Files.createDirectories(Paths.get(uploadDirPath));
//            Path filePath = Paths.get(uploadDirPath,newFile.getName());
//            Files.write(filePath,file.getBytes());

        //save metadata in database
//            FileEntity saved = fileRepository.save(newFile);
//            return Map.of("Success",true,"file",saved);
//
//        }
//        catch (Exception e){
//            return Map.of("Success",false,"error",e.getMessage());
//        }
//    }


}
