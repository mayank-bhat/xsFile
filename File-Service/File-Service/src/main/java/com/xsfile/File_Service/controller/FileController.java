package com.xsfile.File_Service.controller;

import com.xsfile.File_Service.dto.FileAndDetailResponse;
import com.xsfile.File_Service.dto.FileRequest;
import com.xsfile.File_Service.dto.FileResponse;
import com.xsfile.File_Service.repository.FileRepository;
import com.xsfile.File_Service.service.FileService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/files")
public class FileController {
    private final FileService fileService;
    private final FileRepository fileRepository;
    private final String UPLOAD_DIR = "uploads";

    public FileController(FileService fileService, FileRepository fileRepository) {
        this.fileService = fileService;
        this.fileRepository = fileRepository;
    }

    @GetMapping("/get-all-files")
    public ResponseEntity<?> getAllFiles() {

        List<FileResponse> files = fileService.getAllFiles();

        if (files != null && !files.isEmpty()) {
            return ResponseEntity.ok(files);
        }

        return ResponseEntity.status(HttpStatus.NO_CONTENT)
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .header("X-Error-Code", "NO_CONTENT_ERROR")
                .header("Cache-Control", "no-cache")
                .body(Map.of(
                        "timestamp", LocalDateTime.now(),
                        "status", HttpStatus.NO_CONTENT.value(),
                        "error", "No Content Error",
                        "message", "Files not found."
                ));
    }
/*
    @GetMapping("/{id}")
    public FileEntity getFileById(@PathVariable Long id){
        return fileRepository.findById(id)
                .orElse(null);
    }
*/
    @GetMapping("/folder/{folderId}")
    public ResponseEntity<?> getFilesByFolder(
            @PathVariable Long folderId) {

        List<FileResponse> files =
                fileService.getFilesByFolder(folderId);

        if (files != null && !files.isEmpty()) {
            return ResponseEntity.ok(files);
        }

        return ResponseEntity.ok(List.of());
    }

    @GetMapping("/unassigned/user/{userId}")
    public List<FileResponse> getUnassignedFilesByUserId(@PathVariable Long userId){
        return fileService.getUnassignedFilesByUserId(userId);
    }

    @GetMapping("/assigned/user/{userId}")
    public ResponseEntity<?> getAssignedFilesByUserId(
            @PathVariable Long userId,
            @RequestParam Long folderId) {

        List<FileResponse> files =
                fileService.getAssignedFilesByUserId(
                        userId,
                        folderId
                );

        return ResponseEntity.ok(files);
    }

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> uploadFile(@RequestParam String name,
                                        @RequestParam(required = false) Long folderId,
                                        @RequestParam Long userId,
                                        @RequestParam MultipartFile file) throws IOException
    {
        if(!file.isEmpty()  && file.getSize() > 0){
            FileRequest fileRequest = new FileRequest();
            fileRequest.setName(name);
            fileRequest.setFolderId(folderId);
            fileRequest.setUserId(userId);

            FileResponse fileResponse = fileService.uploadFile(fileRequest,file);
            if(fileResponse != null){
                return ResponseEntity.ok(fileResponse);
            }
        }
        else {
            return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE)
                    .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                    .header("X-Error-Code", "NO_CONTENT")
                    .header("Cache-Control", "no-cache")
                    .body(Map.of(
                            "timestamp", LocalDateTime.now(),
                            "status", HttpStatus.NOT_ACCEPTABLE.value(),
                            "error", "Uploading empty or invalid file",
                            "message", "Uploading empty or invalid file"
                    ));
        }
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .header("X-Error-Code", "INTERNAL_SERVER_ERROR")
                .header("Cache-Control", "no-cache")
                .body(Map.of(
                        "timestamp", LocalDateTime.now(),
                        "status", HttpStatus.INTERNAL_SERVER_ERROR.value(),
                        "error", "Server Error",
                        "message", "Something went wrong while file storing"
                ));
    }

    @GetMapping("/preview/{id}")
    public ResponseEntity<byte[]> previewFile(@PathVariable Long id) {

        FileAndDetailResponse fileResponse = fileService.downloadFile(id);

        if (fileResponse == null) {
            return ResponseEntity.notFound().build();
        }

        MediaType mediaType;

        try {

            mediaType =
                    MediaType.parseMediaType(
                            fileResponse.getContentType()
                    );

        } catch (Exception e) {

            mediaType =
                    MediaType.APPLICATION_OCTET_STREAM;

        }

        return ResponseEntity.ok()
                .contentLength(fileResponse.getSize())
                .contentType(mediaType)
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "inline; filename=\"" +
                                fileResponse.getName() +
                                "\""
                )
                .body(fileResponse.getData());
    }

    @GetMapping("/download/{id}")
    public ResponseEntity<byte[]> downloadFile(@PathVariable Long id) {
        FileAndDetailResponse fileResponse = fileService.downloadFile(id);
        if (fileResponse == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok()
                .contentLength(fileResponse.getSize())
                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"" + fileResponse.getName() + "\"")
                .body(fileResponse.getData());
    }

    @PatchMapping("/update/rename")
    public ResponseEntity<Map<String,Object>> renameFile(@RequestParam Long fileId,
                                                         @RequestParam String oldName,
                                                         @RequestParam String newName){
        if(fileService.renameFile(fileId,oldName,newName)){
            return ResponseEntity.ok(Map.of(
                    "Success",true,
                    "fileId",fileId,
                    "fileName",newName.trim()
            ));
        }

        return ResponseEntity.ok(Map.of(
                "Success",false,
                "fileId",fileId,
                "error","Something went wrong folder name not changed"
        ));
    }


    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Map<String,Object>> deleteFile(@PathVariable Long id){
        if(fileService.deleteFile(id)){
            return ResponseEntity.status(HttpStatus.OK)
                    .body(Map.of(
                            "timestamp", LocalDateTime.now(),
                            "status", HttpStatus.OK.value(),
                            "message", "File Deleted Successfully"
                    ));
        }

        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .header("X-Error-Code", "NOT_FOUND")
                .header("Cache-Control", "no-cache")
                .body(Map.of(
                        "timestamp", LocalDateTime.now(),
                        "status", HttpStatus.NOT_FOUND.value(),
                        "error", "File Not Found",
                        "message", "File not found"
                ));
    }

    @DeleteMapping("/delete-all/{folderId}")
    public void deleteFilesByFolderId(@PathVariable Long folderId){
        System.out.println("Reached to : File controller : /get-all-files");
        fileService.deleteFilesByFolderId(folderId);
    }
}
