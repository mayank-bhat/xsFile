package com.xsfile.Email_Service.client;

import com.xsfile.Email_Service.dto.RegisterResponse;
import com.xsfile.Email_Service.dto.UserExistResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

@FeignClient(name = "Login-Service")
public interface RegistrationClient {
    @PostMapping("auth/complete-registration/{email}")
    RegisterResponse completeRegistration(@PathVariable("email") String email);

    @GetMapping("/user/user-exist")
    ResponseEntity<UserExistResponse> checkUserExist(@RequestParam String email);
}