package com.example.demo.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.example.demo.model.Role;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor

public class DataInitializer implements CommandLineRunner {

    private final UserRepository repo;
    private final PasswordEncoder encoder;

    @Override
    public void run(String... args) {
//        if (repo.findByUsername("admin").isEmpty()) {
//            User admin = new User(null, "admin",
//                    encoder.encode("admin123"),
//                    "admin@example.com",
//                    Role.ADMIN);
//            repo.save(admin);
//            System.out.println("Admin Created: admin / admin123");
//        }
    	if (repo.findByUsername("admin").isEmpty()) {

    	    User admin = new User(
    	            null,                         // id
    	            "admin",                      // username
    	            encoder.encode("admin123"),   // password
    	            "admin@example.com",          // email
    	            null,                         // resetToken
    	            null,                         // resetTokenExpiry
    	            Role.ADMIN                    // role
    	    );

    	    repo.save(admin);
    	    System.out.println("Admin Created: admin / admin123");
    	}
    }
}
