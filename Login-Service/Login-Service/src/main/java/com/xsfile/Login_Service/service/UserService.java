package com.xsfile.Login_Service.service;

import com.xsfile.Login_Service.dto.*;
import com.xsfile.Login_Service.entity.PendingRegistration;
import com.xsfile.Login_Service.entity.User;
import com.xsfile.Login_Service.enums.UserRole;
import com.xsfile.Login_Service.exception.InvalidEmailOrPassword;
import com.xsfile.Login_Service.exception.SomethingWentWrongException;
import com.xsfile.Login_Service.exception.UserAlreadyExistsException;
import com.xsfile.Login_Service.exception.UserNotExistsException;
import com.xsfile.Login_Service.repository.PendingRegistrationRepository;
import com.xsfile.Login_Service.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final PendingRegistrationRepository pendingRegistrationRepository;

    UserService(UserRepository userRepository, PasswordEncoder passwordEncoder, PendingRegistrationRepository pendingRegistrationRepository){
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.pendingRegistrationRepository = pendingRegistrationRepository;
    }

    public UserExistResponse checkUserExists(String email){
        UserExistResponse resp = new UserExistResponse();
        resp.setEmail(email);
        resp.setIsExist(false);

        User user = userRepository.findByEmail(email)
                .orElse(null);

        if(user != null){
            resp.setId(user.getId());
            resp.setIsExist(true);
        }

        return resp;
    }

    @Transactional
    public RegisterResponse registerUser(RegisterRequest registerRequest) {
        String email = registerRequest.getEmail();

        if (userRepository.existsByEmail(email)) {
            return new RegisterResponse(
                    email,
                    true,
                    false
            );
        }

        PendingRegistration pending = pendingRegistrationRepository
                        .findByEmail(email)
                        .orElseGet(PendingRegistration::new);

        pending.setName(registerRequest.getName());
        pending.setEmail(email);

        pending.setPassword(
                passwordEncoder.encode(
                        registerRequest.getPassword()
                )
        );

        pending.setDescription(registerRequest.getDescription());
        pending.setExpiresAt(
                LocalDateTime.now().plusMinutes(10)
        );

        pendingRegistrationRepository.save(pending);

        return new RegisterResponse(
                email,
                false,
                true
        );
    }

    @Transactional
    public String registerAdmin(RegisterRequest registerRequest) {

        if(userRepository.existsByEmail(registerRequest.getEmail())){
            throw new UserAlreadyExistsException("Email Already Exists...!");
        }

        User user = new User();
        user.setName(registerRequest.getName());
        user.setEmail(registerRequest.getEmail());
        user.setPassword(passwordEncoder.encode(registerRequest.getPassword()));
        user.setDescription(registerRequest.getDescription());
        user.setRole(UserRole.ADMIN);

        userRepository.save(user);
        return "User Saved Successfully...!";
    }

    @Transactional
    public String makeAdmin(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotExistsException("User not found"));
        user.setRole(UserRole.ADMIN);
        userRepository.save(user);
        return "User role changed to Admin";
    }

    @Transactional
    public UserRequest loginUser(LoginRequest loginRequest){
        User tempUser = userRepository.findByEmail(loginRequest.getEmail())
                .orElseThrow(()-> new UserNotExistsException("Invalid Credential"));

        if(!(passwordEncoder.matches(loginRequest.getPassword(),tempUser.getPassword()))){
            throw new InvalidEmailOrPassword("Invalid Email or Password");
        }

        return new UserRequest(tempUser.getId(), tempUser.getName(),tempUser.getEmail(),loginRequest.getPassword(),tempUser.getDescription());
    }

    @Transactional
    public UserRequest updateUserNameAndDescriptionByEmail(UserRequest userRequest){
        User user = userRepository.findByEmail(userRequest.getEmail())
            .orElseThrow(()->new SomethingWentWrongException("User email not found, User could not get updated"));
        user.setName(userRequest.getName());
        user.setDescription(userRequest.getDescription());

        userRepository.save(user);
        return userRequest;

    }

    @Transactional
    public String updateEmailByEmail(String oldEmail, String newEmail){
        User user = userRepository.findByEmail(oldEmail)
                .orElseThrow(()->new SomethingWentWrongException("User email not found, User Email could not get updated"));

        if(userRepository.existsByEmail(newEmail)){
           throw new UserAlreadyExistsException("User New Email already exist, User Email could not get updated by existent email");
        }

        user.setEmail(newEmail);

        userRepository.updateUserEmail(user.getId(), newEmail);
        return newEmail;
    }

    @Transactional
    public boolean updatePasswordByEmail(String email, String pass){
        userRepository.updateUserPassword(email, passwordEncoder.encode(pass));
        return true;
    }

    @Transactional
    public User updateUserBasicDetails(UserRequest userRequest){
        User tempUser = userRepository.findById(userRequest.getId())
                .orElseThrow(()-> new UserNotExistsException("Invalid Credential"));

        tempUser.setName(userRequest.getName());
        tempUser.setEmail(userRequest.getEmail());
        tempUser.setDescription(userRequest.getDescription());

        return userRepository.save(tempUser);
    }

    @Transactional
    public void deleteUserByEmail(String email){
        User tempUser = userRepository.findByEmail(email)
                .orElseThrow(()-> new UserNotExistsException("Invalid Email"));

        userRepository.deleteUserById(tempUser.getId());
    }
}
