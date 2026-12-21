package com.fastfix.service;

import com.fastfix.entity.Customer;
import com.fastfix.entity.User;
import com.fastfix.request.ChangeEmployeeDataRequest;
import jakarta.mail.MessagingException;

public interface EmailService {

    void updateUserAccountDataEmail(User user, String siteUrl) throws MessagingException;
    void sendForgotPasswordEmail(User user,String siteUrl) throws MessagingException;
    void warmNotification(Customer customer, String siteUrl) throws MessagingException;
    void changeEmployeeEmail(String siteUrl, String email,User admin ,User user) throws MessagingException;
    void startOderEmail(String email,String customerFirstName,User sender) throws MessagingException;
    void completeOrderNotificationEmail(User from,String firstName,String email,byte[]pdf,Long invoiceId) throws MessagingException;
    void closeOrderByEmployee(User from,String customerFirstName,String email) throws MessagingException;
}
