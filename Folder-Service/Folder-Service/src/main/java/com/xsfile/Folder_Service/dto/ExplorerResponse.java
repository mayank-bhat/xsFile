package com.xsfile.Folder_Service.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@AllArgsConstructor @NoArgsConstructor
@Setter  @Getter
public class ExplorerResponse {
    private List<FolderResponse> folders;
    private List<FileResponse> files;
}
