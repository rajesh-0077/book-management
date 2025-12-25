package com.example.demo.controller;

import com.example.demo.model.User;
import com.example.demo.model.UserAddress;
import com.example.demo.repository.UserAddressRepository;
import com.example.demo.repository.UserRepository;
import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.Map;

@RestController
@RequestMapping("/api/address")
@RequiredArgsConstructor
public class AddressController {

    private final UserAddressRepository addressRepo;
    private final UserRepository userRepo;

    @GetMapping
    public UserAddress getAddress(Principal p) {
        User user = userRepo.findByUsername(p.getName()).orElseThrow();
        return addressRepo.findByUserId(user.getId());
    }

    @PostMapping("/save")
    public UserAddress saveAddress(@RequestBody Map<String, String> body, Principal p) {
        User user = userRepo.findByUsername(p.getName()).orElseThrow();

        UserAddress addr = addressRepo.findByUserId(user.getId());
        if (addr == null) addr = new UserAddress();

        addr.setUser(user);
        addr.setName(body.get("name"));
        addr.setPhone(body.get("phone"));
        addr.setAddress(body.get("address"));
        addr.setCity(body.get("city"));
        addr.setPincode(body.get("pincode"));

        return addressRepo.save(addr);
    }
}
