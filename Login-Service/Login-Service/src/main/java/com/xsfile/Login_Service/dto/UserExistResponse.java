package com.xsfile.Login_Service.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@AllArgsConstructor @NoArgsConstructor
@Setter @Getter
public class UserExistResponse {
    private Long id;
    private String email;
    private Boolean isExist;

}
