package com.xsfile.Login_Service.repository;

import com.xsfile.Login_Service.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User,Long> {

    public boolean existsByEmail(String email);
    //public boolean existsByUsername(String username);

    public Optional<User> findByEmail(String email);
    //public Optional<User> findByUsername(String username);

    public void deleteUserById(Long id);

//    @Query("SELECT u.id, u.name, u.email, u.password, u.description FROM user u where u.email = :email and u.password = :password")
//    public Optional<User> findByEmailAndPassword(@Param("email") String email, @Param("password") String password);

//    @Query("SELECT u.id, u.name, u.email, u.password, u.description FROM user u where u.username = :username and u.password = :password")
//    public Optional<User> findByUsernameAndPassword(@Param("username") String email, @Param("password") String password);

    @Modifying
    @Transactional
    @Query("""
        UPDATE User u
        SET u.email = COALESCE(:email, u.email)
        WHERE u.id = :id
        """)
    int updateUserEmail(@Param("id") Long id, @Param("email") String email);

    @Modifying
    @Transactional
    @Query("""
        UPDATE User u
        SET u.email = COALESCE(:newEmail, u.email)
        WHERE u.email = :oldEmail
        """)
    int updateUserEmail(@Param("oldEmail") String oldEmail, @Param("newEmail") String newEmail);

    @Modifying
    @Transactional
    @Query("""
        UPDATE User u
        SET u.password = COALESCE(:password, u.password)
        WHERE u.email = :email
        """)
    int updateUserPassword(@Param("email") String email, @Param("password") String password);
}
