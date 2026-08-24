package com.xsfile.Login_Service.service;

import com.xsfile.Login_Service.dto.RegisterResponse;
import com.xsfile.Login_Service.entity.PendingRegistration;
import com.xsfile.Login_Service.entity.User;
import com.xsfile.Login_Service.enums.UserRole;
import com.xsfile.Login_Service.repository.PendingRegistrationRepository;
import com.xsfile.Login_Service.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class RegistrationService {

    private final PendingRegistrationRepository pendingRegistrationRepository;
    private final UserRepository userRepository;

    public RegistrationService(PendingRegistrationRepository pendingRegistrationRepository,
                               UserRepository userRepository) {
        this.pendingRegistrationRepository = pendingRegistrationRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public RegisterResponse completeRegistration(String email) {
        PendingRegistration pending = pendingRegistrationRepository.findByEmail(email)
                .orElse(null);

        if(pending == null){
            return null;
        }
        // Create REAL user
        User user = new User();
        user.setName(pending.getName());
        user.setEmail(pending.getEmail());
        // Already encoded
        user.setPassword(pending.getPassword());
        user.setDescription(pending.getDescription());
        user.setRole(UserRole.USER);
        userRepository.save(user);

        // Remove temporary registration
        pendingRegistrationRepository.delete(pending);

        return new RegisterResponse(
                user.getEmail(),
                true,
                true);
    }
}