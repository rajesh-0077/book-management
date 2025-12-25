//package com.example.demo.model;
//
//import jakarta.persistence.*;
//import lombok.*;
//import java.time.LocalDateTime;
//
//@Entity
//@Data
//@NoArgsConstructor
//@AllArgsConstructor
//public class Payment {
//    @Id
//    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "payment_seq")
//    @SequenceGenerator(name = "payment_seq", sequenceName = "payment_seq", allocationSize = 1)
//    private Long id;
//
//    @ManyToOne
//    private Order order;
//
//    private String stripeSessionId;
//    private String stripePaymentIntent;
//    private String stripeStatus; // e.g., "paid", "unpaid"
//    private Long amount; // in cents/paise equivalent the smallest unit as returned by Stripe (in cents for USD)
//    private String currency;
//
//    private LocalDateTime createdAt = LocalDateTime.now();
//}
