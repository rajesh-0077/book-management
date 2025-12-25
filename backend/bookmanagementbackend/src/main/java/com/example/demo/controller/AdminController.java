//package com.example.demo.controller;
//
//import java.util.List;
//
//import org.springframework.web.bind.annotation.GetMapping;
//import org.springframework.web.bind.annotation.RequestMapping;
//import org.springframework.web.bind.annotation.RestController;
//
//import com.example.demo.model.Feedback;
//import com.example.demo.repository.FeedbackRepository;
//
//import lombok.RequiredArgsConstructor;
//
//@RestController
//@RequestMapping("/api/admin")
//@RequiredArgsConstructor
//public class AdminController {
//
//    private final FeedbackRepository feedbackRepo;
//
//    @GetMapping("/feedbacks")
//    public List<Feedback> getAllFeedbacks() {
//        return feedbackRepo.findAll();
//    }
//}
package com.example.demo.controller;

import com.example.demo.model.User;
import com.example.demo.model.Order;
import com.example.demo.model.Feedback;
import com.example.demo.repository.UserRepository;
import com.example.demo.repository.OrderRepository;
import com.example.demo.repository.FeedbackRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final FeedbackRepository feedbackRepo;
    private final UserRepository userRepo;
    private final OrderRepository orderRepo;

    // -------------------------------------------------------------
    // 1️⃣ FETCH ALL FEEDBACK (already in your project)
    // -------------------------------------------------------------
    @GetMapping("/feedbacks")
    public List<Feedback> getAllFeedbacks() {
        return feedbackRepo.findAll();
    }
 // ✅ ADMIN FEEDBACK COUNT
    @GetMapping("/admin/feedback/count")
    public long feedbackCount() {
        return feedbackRepo.count();
    }


    // -------------------------------------------------------------
    // 2️⃣ GET ALL CUSTOMERS
    // -------------------------------------------------------------
    @GetMapping("/customers")
    public List<Map<String, Object>> getAllCustomers() {

        List<User> users = userRepo.findAll();
        List<Map<String, Object>> response = new ArrayList<>();

        for (User u : users) {

            if (u.getRole().name().equals("CUSTOMER")) {

                int orderCount = orderRepo.findByUserId(u.getId()).size();

                Map<String, Object> map = new HashMap<>();
                map.put("id", u.getId());
                map.put("username", u.getUsername());
                map.put("email", u.getEmail());
                map.put("orderCount", orderCount);

                response.add(map);
            }
        }

        return response;
    }

    // -------------------------------------------------------------
    // 3️⃣ GET CUSTOMER DETAILS + ORDER HISTORY
    // -------------------------------------------------------------
    @GetMapping("/customers/{userId}")
    public Map<String, Object> getCustomerDetails(@PathVariable Long userId) {

        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Order> orders = orderRepo.findByUserIdOrderByOrderDateDesc(userId);

        // Force lazy load of items
        orders.forEach(o -> {
            o.getOrderItems().size();
            o.getOrderItems().forEach(item -> item.getBook().getName());
        });

        Map<String, Object> map = new HashMap<>();
        map.put("user", user);
        map.put("orders", orders);

        return map;
    }
}
