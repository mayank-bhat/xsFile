package com.xsfile.Login_Service.exception;

public class InvalidEmailOrPassword extends RuntimeException{
    public InvalidEmailOrPassword(String msg){
        super(msg);
    }
}
