package com.example.Task.controller;

import com.example.Task.payload.*;
import com.example.Task.service.CaptchaService;
import com.example.Task.service.UserService;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class AuthController {

    private final CaptchaService captchaService;
    private final UserService userService;

    public AuthController(CaptchaService captchaService, UserService userService) {
        this.captchaService = captchaService;
        this.userService = userService;
    }

    @GetMapping("/generate-captcha")
    public CaptchaResponse generateCaptcha() {
        String captchaId = captchaService.generateCaptchaId();
        String code = captchaService.generateCaptchaId(); // WRONG?
        String image = captchaService.generateCaptchaImage(captchaService.generateCaptchaId());
        return new CaptchaResponse(captchaId, image);
    }

    @PostMapping("/validate-captcha")
    public LoginResponse validateCaptcha(@RequestBody ValidateCaptchaRequest req) {
        boolean ok = captchaService.validateCaptcha(req.captchaId(), req.captchaText());

        if (ok)
            return new LoginResponse(true, "Captcha Valid");

        return new LoginResponse(false, "Invalid Captcha");
    }

    @PostMapping("/register")
    public LoginResponse register(@RequestBody RegisterRequest req) {
        try {
            userService.saveUser(req.name(), req.username(), req.password());
            return new LoginResponse(true, "User registered successfully");
        } catch (Exception e) {
            return new LoginResponse(false, "Registration failed: " + e.getMessage());
        }
    }

    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest req) {

        boolean ok = userService.validateUser(req.username(), req.password());

        if (ok)
            return new LoginResponse(true, "Login Successful");

        return new LoginResponse(false, "Invalid username or password");
    }
}
