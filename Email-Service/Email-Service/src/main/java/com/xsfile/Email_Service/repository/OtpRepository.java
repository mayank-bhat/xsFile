package com.xsfile.Email_Service.repository;

import com.xsfile.Email_Service.entity.Otp;
import com.xsfile.Email_Service.enums.OtpPurpose;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;

@Repository
public interface OtpRepository extends JpaRepository<Otp,Long> {

    @Modifying
    @Transactional
    @Query("DELETE FROM Otp o WHERE o.expiresAt < :time")
    void deleteExpiredOtps(@Param("time") LocalDateTime time);

    Optional<Otp> findFirstByEmailAndOtpPurposeOrderByCreatedAtDesc(
            String email,
            OtpPurpose otpPurpose
    );
}
