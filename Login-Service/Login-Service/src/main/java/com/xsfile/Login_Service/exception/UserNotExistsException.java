package com.xsfile.Login_Service.exception;

public class UserNotExistsException extends RuntimeException{
    public UserNotExistsException(String msg){
        super(msg);
    }
}
