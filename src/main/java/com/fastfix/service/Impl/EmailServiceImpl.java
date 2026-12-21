package com.fastfix.service.Impl;

import com.fastfix.entity.Customer;
import com.fastfix.entity.DeviceIntake;
import com.fastfix.entity.User;
import com.fastfix.request.ChangeEmployeeDataRequest;
import com.fastfix.service.EmailService;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMailMessage;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;

import javax.swing.text.html.HTML;

@Service
public class EmailServiceImpl implements EmailService {

    private final JavaMailSender javaMailSender;
    private final TemplateEngine templateEngine;

    public EmailServiceImpl(JavaMailSender javaMailSender, TemplateEngine templateEngine) {
        this.javaMailSender = javaMailSender;
        this.templateEngine = templateEngine;
    }


    @Override
    @Async
    public void updateUserAccountDataEmail(User user,String siteUrl) throws MessagingException {
        MimeMessage message = javaMailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message,true);

        String verifyUrl = siteUrl + "/api/auth/verify?code=" + user.getVerificationCode();

        Context context = new Context();
        context.setVariable("verify",verifyUrl);

        String htmlContent = templateEngine.process("email/user_change_email.html",context);

        helper.setSubject("Account Verification");
        helper.setTo(user.getAlternativeEmail());
        helper.setFrom("mkoszalka0@gmail.com");
        helper.setText(htmlContent,true);


        javaMailSender.send(message);
    }

    @Override
    @Async
    public void sendForgotPasswordEmail(User user,String siteUrl) throws MessagingException {
        MimeMessage message = javaMailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message,true);

        String verifyUrl = siteUrl + "/api/auth/reset-password?token=" + user.getVerificationToken();

        Context context = new Context();
        context.setVariable("verify",verifyUrl);

        String htmlContent = templateEngine.process("email/reset_password_email.html",context);

        helper.setFrom("mkoszalka0@gmail.com");
        helper.setTo(user.getEmail());
        helper.setSubject("Reset Password");
        helper.setText(htmlContent,true);

        javaMailSender.send(message);
    }

    @Async
    @Override
    public void warmNotification(Customer customer, String siteUrl) throws MessagingException{
        MimeMessage message = javaMailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message,true);


        Context context = new Context();
        context.setVariable("customerFirstName",customer.getCustomerFirstName());

        String htmlContext = templateEngine.process("email/warm_notification_email.html",context);

        helper.setFrom("mkoszalka0@gmail.com");
        helper.setTo(customer.getCustomerEmail());
        helper.setSubject("Equipment Received");
        helper.setText(htmlContext,true);
        javaMailSender.send(message);
    }

    @Async
    @Override
    public void changeEmployeeEmail(String siteUrl, String email,User admin ,User user) throws MessagingException {
        MimeMessage message = javaMailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message,true);

        String verifyUrl = siteUrl + "/api/auth/verify?code=" + user.getVerificationCode();
        Context context = new Context();
        context.setVariable("email",email);
        context.setVariable("verifyUrl",verifyUrl);

        String htmlContext = templateEngine.process("email/change_employee_email.html",context);

        helper.setFrom(admin.getEmail());
        helper.setTo(email);
        helper.setText(htmlContext,true);
        helper.setSubject("Confirmation of email address change");

        javaMailSender.send(message);


    }

    @Override
    @Async
    public void startOderEmail(String email,String customerFirstName,User sender) throws MessagingException {
        MimeMessage message = javaMailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message,true);

        Context context = new Context();
        context.setVariable("customerFirstName",customerFirstName);

        String htmlContext = templateEngine.process("email/start_order.html",context);

        helper.setFrom(sender.getEmail());
        helper.setTo(email);
        helper.setSubject("Your Order Is Now Being Processed – FastFix");
        helper.setText(htmlContext,true);
        javaMailSender.send(message);
    }

    @Async
    @Override
    public void completeOrderNotificationEmail(User from,String firstName,String email,byte[]pdf,Long invoiceId) throws MessagingException {
        MimeMessage message = javaMailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message,MimeMessageHelper.MULTIPART_MODE_MIXED_RELATED,"UTF-8");

        Context context = new Context();
        context.setVariable("customerFirstName",firstName);

        String htmlContext = templateEngine.process("email/complete_order.html",context);

        helper.setFrom(from.getEmail());
        helper.setTo(email);
        helper.setText(htmlContext,true);
        helper.setSubject("Your Device Repair Has Been Completed – FastFix");
        helper.addAttachment("Invoice-" + invoiceId + ".pdf",new ByteArrayResource(pdf));
        javaMailSender.send(message);
    }

    @Override
    @Async
    public void closeOrderByEmployee(User from,String customerFirstName,String email) throws MessagingException {
        MimeMessage message = javaMailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message,true);

        Context context = new Context();
        context.setVariable("customerFirstName",customerFirstName);

        String htmlContext = templateEngine.process("email/close_order.html",context);

        helper.setFrom(from.getEmail());
        helper.setTo(email);
        helper.setText(htmlContext,true);
        helper.setSubject("Your Order Has Been Successfully Closed – FastFix");

        javaMailSender.send(message);
    }
}
