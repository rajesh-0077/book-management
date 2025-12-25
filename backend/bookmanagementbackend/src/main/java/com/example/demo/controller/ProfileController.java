//package com.example.demo.controller;
//
//import com.example.demo.dto.UserProfileDto;
//import com.example.demo.model.User;
//import com.example.demo.repository.UserRepository;
//import lombok.RequiredArgsConstructor;
//import org.springframework.web.bind.annotation.*;
//
//import java.security.Principal;
//
//@RestController
//@RequestMapping("/api/profile")
//@RequiredArgsConstructor
//public class ProfileController {
//
//    private final UserRepository userRepo;
//
//    // GET /api/profile/me  -> logged-in user info
//    @GetMapping("/me")
//    public UserProfileDto getMyProfile(Principal p) {
//        User user = userRepo.findByUsername(p.getName())
//                .orElseThrow(() -> new RuntimeException("User not found"));
//
//        return new UserProfileDto(
//                user.getId(),
//                user.getUsername(),
//                user.getEmail(),
//                user.getRole()
//        );
//    }
// // ✅ UPDATE PROFILE (username + email)
//    @PutMapping("/update")
//    public UserProfileDto updateMyProfile(@RequestBody UserProfileDto dto, Principal p) {
//
//        User user = userRepo.findByUsername(p.getName())
//                .orElseThrow(() -> new RuntimeException("User not found"));
//
//        user.setUsername(dto.getUsername());
//        user.setEmail(dto.getEmail());
//
//        User updated = userRepo.save(user);
//
//        return new UserProfileDto(
//                updated.getId(),
//                updated.getUsername(),
//                updated.getEmail(),
//                updated.getRole()
//        );
//    }
//    
//
//}
package com.example.demo.controller;

import com.example.demo.dto.UserProfileDto;
import com.example.demo.model.User;
import com.example.demo.model.UserAddress;
import com.example.demo.repository.UserAddressRepository;
import com.example.demo.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
public class ProfileController {

    private final UserRepository userRepo;
    private final UserAddressRepository addressRepo;

    /**
     * GET /api/profile/me
     * Returns basic profile info plus the saved address (if any).
     */
    @GetMapping("/me")
    public Map<String, Object> getMyProfile(Principal p) {
        User user = userRepo.findByUsername(p.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        UserAddress addr = addressRepo.findByUserId(user.getId());

        Map<String, Object> response = new HashMap<>();
        response.put("id", user.getId());
        response.put("username", user.getUsername());
        response.put("email", user.getEmail());
        response.put("role", user.getRole());
        response.put("address", addr);  // may be null if not set

        return response;
    }

    /**
     * PUT /api/profile/update
     * Update username and email for the logged-in user.
     * Accepts UserProfileDto in request body and returns updated UserProfileDto.
     */
    @PutMapping("/update")
    public UserProfileDto updateMyProfile(@RequestBody UserProfileDto dto, Principal p) {

        // load user using userRepo (not addressRepo)
        User user = userRepo.findByUsername(p.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setUsername(dto.getUsername());
        user.setEmail(dto.getEmail());

        User updated = userRepo.save(user);

        return new UserProfileDto(
                updated.getId(),
                updated.getUsername(),
                updated.getEmail(),
                updated.getRole()
        );
    }
}
