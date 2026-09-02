package com.xsfile.File_Service.client;

import com.xsfile.File_Service.dto.FolderResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.Map;

@FeignClient(name = "Folder-Service")
public interface FolderClient {

    @GetMapping("/api/folders/{id}")
    FolderResponse getFolderById(
            @PathVariable Long id
    );

    @PostMapping("/api/folders/{folderId}/verify-password")
    Map<String, Object> verifyFolderPassword(
            @PathVariable Long folderId,
            @RequestBody Map<String, String> request
    );
}