package com.xsfile.Search_Service.controller;

import com.xsfile.Search_Service.client.FileSearchClient;
import com.xsfile.Search_Service.client.FolderSearchClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/search")
public class SearchController {
    private final FileSearchClient fileSearchClient;
    private final FolderSearchClient folderSearchClient;


    public SearchController(FileSearchClient fileSearchClient, FolderSearchClient folderSearchClient) {
        this.fileSearchClient = fileSearchClient;
        this.folderSearchClient = folderSearchClient;
    }

    @GetMapping
    public Map<String,Object> search(@RequestParam String query){
        List<Map<String,Object>> allFiles = fileSearchClient.getAllFiles();
        List<Map<String,Object>> allFolders = folderSearchClient.getAllFolders();

        List<Map<String,Object>> fileResult = allFiles.stream()
                .filter((f->f.get("name").toString().toLowerCase().contains(query.toLowerCase())))
                .toList();

        List<Map<String,Object>> folderResult = allFolders.stream()
                .filter(f->f.get("name").toString().toLowerCase().contains(query.toLowerCase()))
                .toList();

        Map<String,Object> res = new HashMap<>();
        res.put("files",fileResult);
        res.put("folder",folderResult);

        return res;
    }

    @GetMapping("/files")
    public List<Map<String,Object>> searchFiles(@RequestParam String query){
        List<Map<String,Object>> allFiles = fileSearchClient.getAllFiles();

        return allFiles.stream()
                .filter((f->f.get("name").toString().toLowerCase().contains(query.toLowerCase())))
                .toList();
    }

    @GetMapping("/folders")
    public List<Map<String,Object>> searchFolders(@RequestParam String query){
        List<Map<String,Object>> allFolders = folderSearchClient.getAllFolders();

        return allFolders.stream()
                .filter((f->f.get("name").toString().toLowerCase().contains(query.toLowerCase())))
                .toList();
    }
}

