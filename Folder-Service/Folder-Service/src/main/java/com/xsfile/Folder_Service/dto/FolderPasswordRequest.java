package com.xsfile.Folder_Service.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class FolderPasswordRequest {

    private String currentPassword;
    private String newPassword;
}