//package com.example.demo.model;
//
//import jakarta.persistence.*;
//import lombok.*;
//import java.time.LocalDateTime;
//import java.util.ArrayList;
//import java.util.List;
//
//import com.fasterxml.jackson.annotation.JsonManagedReference;
//
//@Entity
//@Table(name = "orders")
//@Data
//@NoArgsConstructor
//@AllArgsConstructor
//public class Order {
//
//    @Id
//    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "order_seq")
//    @SequenceGenerator(name = "order_seq", sequenceName = "order_seq", allocationSize = 1)
//    private Long id;
//
//    @ManyToOne
//    private User user;
//
//    private double total;
//
//    @Column(name = "order_date")
//    private LocalDateTime orderDate;
//
//    @Enumerated(EnumType.STRING)
//    private OrderStatus status = OrderStatus.PENDING;
//
//    // One Order -> Many OrderItems
//    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
//    @JsonManagedReference
//    private List<OrderItem> orderItems = new ArrayList<>();
//
//    // Custom constructor for convenience
//    public Order(User user, double total, LocalDateTime orderDate) {
//        this.user = user;
//        this.total = total;
//        this.orderDate = orderDate;
//    }
//
//    // helper
//    public void addOrderItem(OrderItem oi) {
//        orderItems.add(oi);
//        oi.setOrder(this);
//    }
//    @Column(length = 1000)
//    private String deliveryAddress;
////    new feild
//    
//}
package com.example.demo.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonManagedReference;

@Entity
@Table(name = "orders")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "order_seq")
    @SequenceGenerator(name = "order_seq", sequenceName = "order_seq", allocationSize = 1)
    private Long id;

//    @ManyToOne
//    private User user;
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id")
    private User user;


    private double total;

    @Column(name = "order_date")
    private LocalDateTime orderDate;

    @Enumerated(EnumType.STRING)
    private OrderStatus status = OrderStatus.PENDING;

    // ⭐ Delivery Address Snapshot
    private String deliveryName;
    private String deliveryPhone;
    private String deliveryAddress;
    private String deliveryCity;
    private String deliveryPincode;

//    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
//    @JsonManagedReference
//    private List<OrderItem> orderItems = new ArrayList<>();
    @OneToMany(mappedBy = "order",
            cascade = CascadeType.ALL,
            orphanRemoval = true,
            fetch = FetchType.EAGER)
 @JsonManagedReference
 private List<OrderItem> orderItems = new ArrayList<>();

    public Order(User user, double total, LocalDateTime orderDate) {
        this.user = user;
        this.total = total;
        this.orderDate = orderDate;
    }

    public void addOrderItem(OrderItem oi) {
        orderItems.add(oi);
        oi.setOrder(this);
    }
    private String paymentTransactionId;

}
