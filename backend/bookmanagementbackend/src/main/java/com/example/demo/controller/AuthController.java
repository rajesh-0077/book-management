
package com.example.demo.controller;

import com.example.demo.model.Role;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.request.AuthRequest;
import com.example.demo.request.ForgotPasswordRequest;
import com.example.demo.request.ResetPasswordRequest;


//import com.example.demo.service.EmailService;
import com.example.demo.config.JwtUtil;

import lombok.RequiredArgsConstructor;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authManager;     
    private final UserRepository userRepo;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;
    
//    @Autowired
//    private EmailService emailService;
    @Autowired
    private UserRepository repo;

    @Autowired
    private PasswordEncoder encoder;

    // Login
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {
        Authentication auth = authManager.authenticate(
            new UsernamePasswordAuthenticationToken(
                request.getUsername(),
                request.getPassword()
            )
        );

        User user = userRepo.findByUsername(request.getUsername()).get();
        String token = jwtUtil.generateToken(user.getUsername());

        Map<String, Object> resp = new HashMap<>();
        resp.put("token", token);
        resp.put("role", user.getRole());
        resp.put("userId", user.getId());

        return ResponseEntity.ok(resp);
    }

    // Signup
//    @PostMapping("/signup")
//    public ResponseEntity<?> signup(@RequestBody User user) {
//
//        if (userRepo.findByUsername(user.getUsername()).isPresent()) {
//            return ResponseEntity.badRequest().body("Username already exists");
//        }
//
//        if (userRepo.findByEmail(user.getEmail()).isPresent()) {
//            return ResponseEntity.badRequest().body("Email already exists");
//        }
//
//        user.setPassword(passwordEncoder.encode(user.getPassword()));
//        user.setRole(Role.CUSTOMER);
//        userRepo.save(user);
//
//        return ResponseEntity.ok("Signup successful");
//    }
 // Signup
    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody User user) {

        if (userRepo.findByUsername(user.getUsername()).isPresent()) {
            return ResponseEntity.badRequest().body("Username already exists");
        }

        if (userRepo.findByEmail(user.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body("Email already exists");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setRole(Role.CUSTOMER);

        userRepo.save(user);

        return ResponseEntity.ok("Signup successful");
    }

    // ------------------ FORGOT PASSWORD ------------------
    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody ForgotPasswordRequest request) {

        User user = repo.findByEmail(request.getEmail()).orElse(null);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Email not found");
        }

        String token = UUID.randomUUID().toString();
        user.setResetToken(token);
        user.setResetTokenExpiry(LocalDateTime.now().plusMinutes(10));
        repo.save(user);

        Map<String, String> response = new HashMap<>();
        response.put("message", "Reset link generated");
        response.put("resetToken", token);  // 🔥 VERY IMPORTANT

        return ResponseEntity.ok(response);
    }

    // ------------------ RESET PASSWORD ------------------

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody ResetPasswordRequest request) {

        // 1️⃣ Get user using Optional
        Optional<User> optionalUser = repo.findByResetToken(request.getToken());

        if (optionalUser.isEmpty()) {
            return ResponseEntity.badRequest().body("Invalid or expired token");
        }

        User user = optionalUser.get();

        // 2️⃣ Update password
        user.setPassword(encoder.encode(request.getPassword()));

        // 3️⃣ Clear token fields
        user.setResetToken(null);
        user.setResetTokenExpiry(null);

        // 4️⃣ Save user
        repo.save(user);

        return ResponseEntity.ok("Password updated successfully");
    }



}
