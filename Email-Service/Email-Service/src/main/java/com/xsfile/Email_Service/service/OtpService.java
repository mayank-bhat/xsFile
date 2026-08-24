package com.xsfile.Email_Service.service;

import com.xsfile.Email_Service.client.RegistrationClient;
import com.xsfile.Email_Service.dto.OtpRequest;
import com.xsfile.Email_Service.dto.OtpResponse;
import com.xsfile.Email_Service.dto.OtpVerifyRequest;
import com.xsfile.Email_Service.dto.OtpVerifyResponse;
import com.xsfile.Email_Service.entity.Otp;
import com.xsfile.Email_Service.enums.OtpPurpose;
import com.xsfile.Email_Service.repository.OtpRepository;
import feign.FeignException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Map;

@Service
public class OtpService {

    private final EmailService emailService;
    private final OtpRepository otpRepository;
    private final RegistrationClient registrationClient;

    public OtpService(EmailService emailService, OtpRepository otpRepository, RegistrationClient registrationClient) {
        this.emailService = emailService;
        this.otpRepository = otpRepository;
        this.registrationClient = registrationClient;
    }

    public static String generate6DigitOtp(){
        return String.valueOf(100000 + new SecureRandom().nextInt(900000));
    }
    public static String generate4DigitOtp(){
        return String.valueOf(1000 + new SecureRandom().nextInt(9000));
    }


    public ResponseEntity<?> sendRegisterEmailVerificationOtp(OtpRequest otpRequest){
        String otpVal = OtpService.generate6DigitOtp();
        String subject = "OTP for Email Verification on xsFile";
        String body = "Use OTP ["+otpVal+"] to verify your email on xsFile.\n\nThank You,\nxsFile" +
                "\n\n----------------------------------------------------------------------\n\nDisclaimer : This is a system" +
                " generated email. Please do not reply to this email. If you have any queries, please contact us on xsFile";

        if(emailService.sendOtpMail(otpRequest.getEmail(),subject,body)){
            Otp tempOtp = new Otp(
                    otpRequest.getEmail(),
                    otpVal,
                    otpRequest.getOtp_purpose() == OtpPurpose.REGISTER_EMAIL_VERIFICATION?OtpPurpose.REGISTER_EMAIL_VERIFICATION:null,
                    LocalDateTime.now(),
                    LocalDateTime.now().plusMinutes(10),
                    false
            );

            otpRepository.save(tempOtp);

            OtpResponse otpResponse = new OtpResponse(
                    otpRequest.getEmail(),
                    otpRequest.getOtp_purpose(),
                    tempOtp.getCreatedAt(),
                    tempOtp.getVerified(),
                    true);

            return ResponseEntity.ok(otpResponse);
        }
        return ResponseEntity.internalServerError()
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .header("X-Error-Code", "EMAIL_DELIVERY_FAILED")
                .header("Cache-Control", "no-cache")
                .body(Map.of(
                        "timestamp", LocalDateTime.now(),
                        "status", HttpStatus.INTERNAL_SERVER_ERROR.value(),
                        "error", "Internal Server Error",
                        "message", "Failed to send the email. Please verify the recipient address or try again later."
                ));
    }

    public ResponseEntity<?> sendLogin2FAOtp(OtpRequest otpRequest){
        String otpVal = OtpService.generate6DigitOtp();
        String subject = "OTP for 2 step Authentication on xsFile";
        String body = "Use OTP ["+otpVal+"] to verify your email on xsFile.\n\nThank You,\nxsFile" +
                "\n\n----------------------------------------------------------------------\n\nDisclaimer : This is a system" +
                " generated email. Please do not reply to this email. If you have any queries, please contact us on xsFile";

        if(emailService.sendOtpMail(otpRequest.getEmail(),subject,body)){
            Otp tempOtp = new Otp(
                    otpRequest.getEmail(),
                    otpVal,
                    otpRequest.getOtp_purpose() == OtpPurpose.LOGIN_2FA?OtpPurpose.LOGIN_2FA:null,
                    LocalDateTime.now(),
                    LocalDateTime.now().plusMinutes(10),
                    false
            );

            otpRepository.save(tempOtp);

            OtpResponse otpResponse = new OtpResponse(
                    otpRequest.getEmail(),
                    otpRequest.getOtp_purpose(),
                    tempOtp.getCreatedAt(),
                    tempOtp.getVerified(),
                    true);

            return ResponseEntity.ok(otpResponse);
        }
        return ResponseEntity.internalServerError()
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .header("X-Error-Code", "EMAIL_DELIVERY_FAILED")
                .header("Cache-Control", "no-cache")
                .body(Map.of(
                        "timestamp", LocalDateTime.now(),
                        "status", HttpStatus.INTERNAL_SERVER_ERROR.value(),
                        "error", "Internal Server Error",
                        "message", "Failed to send the email. Please verify the recipient address or try again later."
                ));
    }

    public ResponseEntity<?> sendForgotPasswordOtp(OtpRequest otpRequest){
        String otpVal = OtpService.generate6DigitOtp();
        String subject = "OTP for Forgot Password request on xsFile";
        String body = "Use OTP ["+otpVal+"] to verify your account on xsFile.\n\nThank You,\nxsFile" +
                "\n\n----------------------------------------------------------------------\n\nDisclaimer : This is a system" +
                " generated email. Please do not reply to this email. If you have any queries, please contact us on xsFile";


        if(emailService.sendOtpMail(otpRequest.getEmail(),subject,body)){
            Otp tempOtp = new Otp(
                    otpRequest.getEmail(),
                    otpVal,
                    otpRequest.getOtp_purpose() == OtpPurpose.FORGOT_PASSWORD?OtpPurpose.FORGOT_PASSWORD:null,
                    LocalDateTime.now(),
                    LocalDateTime.now().plusMinutes(10),
                    false
            );

            otpRepository.save(tempOtp);

            OtpResponse otpResponse = new OtpResponse(
                    otpRequest.getEmail(),
                    otpRequest.getOtp_purpose(),
                    tempOtp.getCreatedAt(),
                    tempOtp.getVerified(),
                    true);

            return ResponseEntity.ok(otpResponse);
        }

        return ResponseEntity.internalServerError()
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .header("X-Error-Code", "EMAIL_DELIVERY_FAILED")
                .header("Cache-Control", "no-cache")
                .body(Map.of(
            "timestamp", LocalDateTime.now(),
                        "status", HttpStatus.INTERNAL_SERVER_ERROR.value(),
                                "error", "Internal Server Error",
                                "message", "Failed to send the email. Please verify the recipient address or try again later."
                                ));
    }

    public ResponseEntity<?> sendVerifyEmailOtp(OtpRequest otpRequest){
        String otpVal = OtpService.generate6DigitOtp();
        String subject = "OTP for Change Email ID of your account on xsFile";
        String body = "Use OTP ["+otpVal+"] to verify your account on xsFile.\n\nThank You,\nxsFile" +
                "\n\n----------------------------------------------------------------------\n\nDisclaimer : This is a system" +
                " generated email. Please do not reply to this email. If you have any queries, please contact us on xsFile";

        if(emailService.sendOtpMail(otpRequest.getEmail(),subject,body)){
            Otp tempOtp = new Otp(
                    otpRequest.getEmail(),
                    otpVal,
                    otpRequest.getOtp_purpose() == OtpPurpose.FORGOT_PASSWORD?OtpPurpose.FORGOT_PASSWORD:null,
                    LocalDateTime.now(),
                    LocalDateTime.now().plusMinutes(10),
                    false
            );

            otpRepository.save(tempOtp);

            OtpResponse otpResponse = new OtpResponse(
                    otpRequest.getEmail(),
                    otpRequest.getOtp_purpose(),
                    tempOtp.getCreatedAt(),
                    tempOtp.getVerified(),
                    true);

            return ResponseEntity.ok(otpResponse);
        }
        return ResponseEntity.internalServerError()
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .header("X-Error-Code", "EMAIL_DELIVERY_FAILED")
                .header("Cache-Control", "no-cache")
                .body(Map.of(
            "timestamp", LocalDateTime.now(),
                        "status", HttpStatus.INTERNAL_SERVER_ERROR.value(),
                                "error", "Internal Server Error",
                                "message", "Failed to send the email. Please verify the recipient address or try again later."
                                ));
    }


    public ResponseEntity<?> sendChangePasswordOtp(OtpRequest otpRequest) {
        String otpVal = OtpService.generate6DigitOtp();
        String subject = "OTP for Change Password of your account on xsFile";
        String body = "Use OTP [" + otpVal + "] to verify your account on xsFile.\n\nThank You,\nxsFile" +
                "\n\n----------------------------------------------------------------------\n\nDisclaimer : This is a system" +
                " generated email. Please do not reply to this email. If you have any queries, please contact us on xsFile";

        if (emailService.sendOtpMail(otpRequest.getEmail(), subject, body)) {
            Otp tempOtp = new Otp(
                    otpRequest.getEmail(),
                    otpVal,
                    otpRequest.getOtp_purpose() == OtpPurpose.CHANGE_PASSWORD ? OtpPurpose.CHANGE_PASSWORD : null,
                    LocalDateTime.now(),
                    LocalDateTime.now().plusMinutes(10),
                    false
            );

            otpRepository.save(tempOtp);

            OtpResponse otpResponse = new OtpResponse(
                    otpRequest.getEmail(),
                    otpRequest.getOtp_purpose(),
                    tempOtp.getCreatedAt(),
                    tempOtp.getVerified(),
                    true);

            return ResponseEntity.ok(otpResponse);
        }

        return ResponseEntity.internalServerError()
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .header("X-Error-Code", "EMAIL_DELIVERY_FAILED")
                .header("Cache-Control", "no-cache")
                .body(Map.of(
                        "timestamp", LocalDateTime.now(),
                        "status", HttpStatus.INTERNAL_SERVER_ERROR.value(),
                        "error", "Internal Server Error",
                        "message", "Failed to send the email. Please verify the recipient address or try again later."
                ));
    }

    public ResponseEntity<?> sendDeleteAccountOtp(OtpRequest otpRequest) {
        String otpVal = OtpService.generate6DigitOtp();
        String subject = "OTP For Delete Your Account on xsFile";
        String body = "Use OTP [" + otpVal + "] to verify your account on xsFile.\n\nThank You,\nxsFile" +
                "\n\n----------------------------------------------------------------------\n\nDisclaimer : This is a system" +
                " generated email. Please do not reply to this email. If you have any queries, please contact us on xsFile";

        if (emailService.sendOtpMail(otpRequest.getEmail(), subject, body)) {
            Otp tempOtp = new Otp(
                    otpRequest.getEmail(),
                    otpVal,
                    otpRequest.getOtp_purpose() == OtpPurpose.DELETE_ACCOUNT ? OtpPurpose.DELETE_ACCOUNT : null,
                    LocalDateTime.now(),
                    LocalDateTime.now().plusMinutes(10),
                    false
            );

            otpRepository.save(tempOtp);

            OtpResponse otpResponse = new OtpResponse(
                    otpRequest.getEmail(),
                    otpRequest.getOtp_purpose(),
                    tempOtp.getCreatedAt(),
                    tempOtp.getVerified(),
                    true);

            return ResponseEntity.ok(otpResponse);
        }

        return ResponseEntity.internalServerError()
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .header("X-Error-Code", "EMAIL_DELIVERY_FAILED")
                .header("Cache-Control", "no-cache")
                .body(Map.of(
                        "timestamp", LocalDateTime.now(),
                        "status", HttpStatus.INTERNAL_SERVER_ERROR.value(),
                        "error", "Internal Server Error",
                        "message", "Failed to send the email. Please verify the recipient address or try again later."
                ));
    }

    public ResponseEntity<?> sendFileDownloadOtp(OtpRequest otpRequest) {
        String otpVal = OtpService.generate6DigitOtp();
        String subject = "OTP for Download File request on xsFile";
        String body = "Use OTP [" + otpVal + "] to verify your account on xsFile.\n\nThank You,\nxsFile" +
                "\n\n----------------------------------------------------------------------\n\nDisclaimer : This is a system" +
                " generated email. Please do not reply to this email. If you have any queries, please contact us on xsFile";

        if (emailService.sendOtpMail(otpRequest.getEmail(), subject, body)) {
            Otp tempOtp = new Otp(
                    otpRequest.getEmail(),
                    otpVal,
                    otpRequest.getOtp_purpose() == OtpPurpose.FILE_DOWNLOAD?OtpPurpose.FILE_DOWNLOAD:null,
                    LocalDateTime.now(),
                    LocalDateTime.now().plusMinutes(10),
                    false
            );

            otpRepository.save(tempOtp);

            OtpResponse otpResponse = new OtpResponse(
                    otpRequest.getEmail(),
                    otpRequest.getOtp_purpose(),
                    tempOtp.getCreatedAt(),
                    tempOtp.getVerified(),
                    true);

            return ResponseEntity.ok(otpResponse);
        }
        return ResponseEntity.internalServerError()
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .header("X-Error-Code", "EMAIL_DELIVERY_FAILED")
                .header("Cache-Control", "no-cache")
                .body(Map.of(
                        "timestamp", LocalDateTime.now(),
                        "status", HttpStatus.INTERNAL_SERVER_ERROR.value(),
                        "error", "Internal Server Error",
                        "message", "Failed to send the email. Please verify the recipient address or try again later."
                ));
    }

    public ResponseEntity<?> send4DigitOtp(OtpRequest otpRequest) {
        String otpVal = OtpService.generate6DigitOtp();
        String subject = "OTP for Email Verification on xsFile";
        String body = "Use OTP [" + otpVal + "] to verify your email on xsFile.\n\nThank You,\nxsFile" +
                "\n\n-----------------------------------------------------------------------\n\nDisclaimer : This is a system " +
                "generated email. Please do not reply to this email. If you have any queries, please contact us on xsFile";

        if (emailService.sendOtpMail(otpRequest.getEmail(), subject, body)) {
            Otp tempOtp = new Otp(
                    otpRequest.getEmail(),
                    otpVal,
                    otpRequest.getOtp_purpose() == OtpPurpose.FORGOT_PASSWORD?OtpPurpose.FORGOT_PASSWORD:null,
                    LocalDateTime.now(),
                    LocalDateTime.now().plusMinutes(10),
                    false
            );

            otpRepository.save(tempOtp);

            OtpResponse otpResponse = new OtpResponse(
                    otpRequest.getEmail(),
                    otpRequest.getOtp_purpose(),
                    tempOtp.getCreatedAt(),
                    tempOtp.getVerified(),
                    true);

            return ResponseEntity.ok(otpResponse);
        }

        return ResponseEntity.internalServerError()
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .header("X-Error-Code", "EMAIL_DELIVERY_FAILED")
                .header("Cache-Control", "no-cache")
                .body(Map.of(
                        "timestamp", LocalDateTime.now(),
                        "status", HttpStatus.INTERNAL_SERVER_ERROR.value(),
                        "error", "Internal Server Error",
                        "message", "Failed to send the email. Please verify the recipient address or try again later."
                ));
    }

    public OtpVerifyResponse verifyOtp(OtpVerifyRequest request) {

        Otp otp = otpRepository
                .findFirstByEmailAndOtpPurposeOrderByCreatedAtDesc(
                        request.getEmail(),
                        request.getOtp_purpose()
                )
                .orElse(null);

        OtpVerifyResponse response = new OtpVerifyResponse(
                        request.getEmail(),
                        false,
                        false
                );

        if (otp != null
                && !LocalDateTime.now().isAfter(otp.getExpiresAt())
                && !otp.getVerified()
                && otp.getOtp().equals(request.getOtp())
                && otp.getOtpPurpose().equals(request.getOtp_purpose())) {

            try {
                registrationClient.completeRegistration(request.getEmail());

                otp.setVerified(true);
                otpRepository.save(otp);
                response.setIsOtpSend(true);
                response.setIsOtpVerified(true);
                return response;

            } catch (FeignException e) {

                System.out.println("Registration service failed: "
                        + e.status());
                e.printStackTrace();
                return response;
            }
        }

        return response;
    }

    public void deleteExpiredOtp(){
        otpRepository.deleteExpiredOtps(LocalDateTime.now());
    }
}
