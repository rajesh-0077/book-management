package com.example.demo.controller;

import java.security.Principal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.Feedback;
import com.example.demo.model.User;
import com.example.demo.repository.FeedbackRepository;
import com.example.demo.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/feedback")
@RequiredArgsConstructor
public class FeedbackController {

    private final FeedbackRepository repo;
    private final UserRepository userRepo;

    @PostMapping
    public Feedback submit(@RequestBody Map<String, String> body, Principal p) {
        User user = userRepo.findByUsername(p.getName()).get();
        Feedback fb = new Feedback(null, user, body.get("message"), LocalDateTime.now());
        return repo.save(fb);
    }

    @GetMapping("/all")
    public List<Feedback> all() {
        return repo.findAll();
    }
}
