package com.xsfile.Folder_Service.controller;

import com.xsfile.Folder_Service.dto.*;
import com.xsfile.Folder_Service.service.FolderService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/folders")
public class FolderController {
    private final FolderService folderService;

    public FolderController(FolderService folderService) {
        this.folderService = folderService;
    }

    @PostMapping("/create")
    public Map<String, Object> createFolder(@RequestBody FolderRequest request){
        return folderService.createFolder(request);
    }


    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteFolder(@PathVariable Long id){
        if(folderService.deleteFolder(id)){
            return ResponseEntity.ok()
                    .body(Map.of(
                            "timestamp", LocalDateTime.now(),
                            "status", HttpStatus.OK.value(),
                            "message", "Folder is deleted successfully."
                    ));
        }

        return ResponseEntity.status(HttpStatus.NOT_IMPLEMENTED)
                .body(Map.of(
                        "timestamp", LocalDateTime.now(),
                        "status", HttpStatus.NOT_IMPLEMENTED.value(),
                        "error", "Not found Error",
                        "message", "Folder not found."
                ));
    }

    @PatchMapping("update/rename")
    public Map<String,Object> renameFolder(@RequestParam Long folderId,
                                           @RequestParam String oldName,
                                           @RequestParam String newName){
        if(folderService.renameFolder(folderId,oldName,newName)){
                return Map.of(
                    "Success",true,
                    "folderId",folderId,
                    "folderName",newName.trim()
                );
        }

        return Map.of(
                "Success",false,
                "folderId",folderId,
                "error","Something went wrong folder name not changed"
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getFolderById(@PathVariable Long id){
        FolderResponse folderResponse = folderService.getFolderById(id);
        if (folderResponse!=null){
            return ResponseEntity.ok(folderResponse);
        }

        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .header("X-Error-Code", "NOT_FOUND_ERROR")
                .header("Cache-Control", "no-cache")
                .body(Map.of(
                        "timestamp", LocalDateTime.now(),
                        "status", HttpStatus.NOT_FOUND.value(),
                        "error", "Not found Error",
                        "message", "Folder not found."
                ));
    }


    @GetMapping("unassigned/user/{userId}")
    public ResponseEntity<?> getUnassignedFoldersByUserId(@PathVariable Long userId)
    {
        List<FolderResponse> folderResponse = folderService.getUnassignedFoldersByUserId(userId);
        if(folderResponse != null){
            return ResponseEntity.ok(folderResponse);
        }

        return ResponseEntity.status(HttpStatus.NO_CONTENT)
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .header("X-Error-Code", "NO_CONTENT_ERROR")
                .header("Cache-Control", "no-cache")
                .body(Map.of(
                        "timestamp", LocalDateTime.now(),
                        "status", HttpStatus.NO_CONTENT.value(),
                        "error", "No Content Error",
                        "message", "Folders not found."
                ));
    }

    @GetMapping("unassigned/folders-files/{userId}")
    public ResponseEntity<?> getUnassignedFoldersAndFilesByUserId(@PathVariable Long userId){
        ExplorerResponse explorerResponse = folderService.getUnassignedFoldersAndFilesByUserId(userId);
        if(explorerResponse != null){
            return ResponseEntity.ok(explorerResponse);
        }

        return ResponseEntity.status(HttpStatus.NO_CONTENT)
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .header("X-Error-Code", "NOT_FOUND_ERROR")
                .header("Cache-Control", "no-cache")
                .body(Map.of(
                        "timestamp", LocalDateTime.now(),
                        "status", HttpStatus.NO_CONTENT.value(),
                        "error", "No Content Error",
                        "message", "Content not found."
                ));
    }

    @GetMapping("/parent/{parentId}")
    public ResponseEntity<?> getFoldersByParent(@PathVariable Long parentId){
        List<FolderResponse> folderResponseList = folderService.getFoldersByParentId(parentId);
        if(folderResponseList != null){
            return ResponseEntity.ok(folderResponseList);
        }

        return ResponseEntity.status(HttpStatus.NO_CONTENT)
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .header("X-Error-Code", "NOT_FOUND_ERROR")
                .header("Cache-Control", "no-cache")
                .body(Map.of(
                        "timestamp", LocalDateTime.now(),
                        "status", HttpStatus.NO_CONTENT.value(),
                        "error", "Not found Error",
                        "message", "No Content."
                ));
    }

    @PatchMapping("/{folderId}/password")
    public ResponseEntity<?> setOrChangePassword(
            @PathVariable Long folderId,
            @RequestBody FolderPasswordRequest request) {

        Map<String, Object> response =
                folderService.setOrChangePassword(
                        folderId,
                        request.getCurrentPassword(),
                        request.getNewPassword()
                );

        if (Boolean.TRUE.equals(response.get("success"))) {

            return ResponseEntity.ok(response);
        }

        return ResponseEntity.badRequest()
                .body(response);
    }

    @PatchMapping("/{folderId}/lock")
    public ResponseEntity<?> lockFolder(
            @PathVariable Long folderId,
            @RequestBody FolderLockRequest request) {

        Map<String, Object> response =
                folderService.lockFolder(
                        folderId,
                        request.getPassword()
                );

        if (Boolean.TRUE.equals(response.get("success"))) {

            return ResponseEntity.ok(response);
        }

        return ResponseEntity.badRequest()
                .body(response);
    }

    @PatchMapping("/{folderId}/unlock")
    public ResponseEntity<?> unlockFolder(
            @PathVariable Long folderId,
            @RequestBody FolderLockRequest request) {

        Map<String, Object> response =
                folderService.unlockFolder(
                        folderId,
                        request.getPassword()
                );

        if (Boolean.TRUE.equals(response.get("success"))) {

            return ResponseEntity.ok(response);
        }

        return ResponseEntity.badRequest()
                .body(response);
    }

    @DeleteMapping("/{folderId}/password")
    public ResponseEntity<?> removePassword(
            @PathVariable Long folderId,
            @RequestBody FolderLockRequest request) {

        Map<String, Object> response =
                folderService.removePassword(
                        folderId,
                        request.getPassword()
                );

        if (Boolean.TRUE.equals(response.get("success"))) {

            return ResponseEntity.ok(response);
        }

        return ResponseEntity.badRequest()
                .body(response);
    }

    @PostMapping("/{folderId}/verify-password")
    public ResponseEntity<?> verifyFolderPassword(
            @PathVariable Long folderId,
            @RequestBody Map<String, String> request) {

        String password = request.get("password");

        boolean valid =
                folderService.verifyFolderPassword(folderId, password);

        if (valid) {

            return ResponseEntity.ok(
                    Map.of(
                            "success", true,
                            "message", "Folder unlocked successfully"
                    )
            );
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of(
                        "success", false,
                        "message", "Incorrect folder password"
                ));
    }

    @GetMapping("/{id}/contents")
    public ResponseEntity<?> getFolderContents(
            @PathVariable Long id) {

        ExplorerResponse response =
                folderService.getFolderContents(id);

        return ResponseEntity.ok(response);
    }
}
