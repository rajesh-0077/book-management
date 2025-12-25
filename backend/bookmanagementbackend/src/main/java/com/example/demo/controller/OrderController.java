
package com.example.demo.controller;

import com.example.demo.model.Book;
import com.example.demo.model.CartItem;
import com.example.demo.model.Order;
import com.example.demo.model.OrderItem;
import com.example.demo.model.OrderStatus;
import com.example.demo.model.User;
import com.example.demo.repository.BookRepository;
import com.example.demo.repository.CartItemRepository;
import com.example.demo.repository.OrderItemRepository;
import com.example.demo.repository.OrderRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.model.UserAddress;
import com.example.demo.repository.UserAddressRepository;
import com.example.demo.service.EmailService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final UserRepository userRepo;
    private final BookRepository bookRepo;
    private final CartItemRepository cartRepo;
    private final OrderRepository orderRepo;
    private final OrderItemRepository orderItemRepo;
    private final UserAddressRepository addressRepo;

    private final EmailService emailService;

    // ------------------------------------------------------
    // PLACE ORDER (from cart)
    // ------------------------------------------------------
    @PostMapping("/place")
    @Transactional
    public Map<String, Object> placeOrder(Principal p) {

        User user = userRepo.findByUsername(p.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        UserAddress addr = addressRepo.findByUserId(user.getId());
        if (addr == null) {
            throw new RuntimeException("Please add your address before placing order");
        }

        List<CartItem> cartItems = cartRepo.findByUserId(user.getId());
        if (cartItems.isEmpty()) {
            throw new RuntimeException("Cart is empty!");
        }

        double total = 0;

        Order order = new Order();
        order.setUser(user);
        order.setOrderDate(LocalDateTime.now());
        order.setStatus(OrderStatus.PENDING);

        order.setDeliveryName(addr.getName());
        order.setDeliveryPhone(addr.getPhone());
        order.setDeliveryAddress(addr.getAddress());
        order.setDeliveryCity(addr.getCity());
        order.setDeliveryPincode(addr.getPincode());

        orderRepo.save(order);

        List<OrderItem> createdItems = new ArrayList<>();

        for (CartItem item : cartItems) {

            Book book = bookRepo.findById(item.getBook().getId())
                    .orElseThrow(() -> new RuntimeException("Book not found"));

            if (book.getStock() < item.getQuantity()) {
                throw new RuntimeException("Not enough stock for: " + book.getName());
            }

            book.setStock(book.getStock() - item.getQuantity());
            bookRepo.save(book);

            OrderItem oi = new OrderItem();
            oi.setBook(book);
            oi.setQuantity(item.getQuantity());
            oi.setPrice(book.getPrice());
            oi.setOrder(order);

            orderItemRepo.save(oi);

            createdItems.add(oi);
            total += book.getPrice() * item.getQuantity();
        }

        order.setTotal(total);
        order.setOrderItems(createdItems);
        orderRepo.save(order);

        cartRepo.deleteByUserId(user.getId());

        // ===============================================================
        // ⭐ UPDATED: SEND INVOICE-STYLE ORDER EMAIL
        // ===============================================================
        StringBuilder invoice = new StringBuilder();
        invoice.append("Hi ").append(user.getUsername()).append(",\n\n");
        invoice.append("Your order #").append(order.getId()).append(" has been placed.\n\n");

        invoice.append("Ordered Items:\n");
        invoice.append("-----------------------------------\n");

        for (OrderItem oi : createdItems) {
            invoice.append("Book Name: ").append(oi.getBook().getName()).append("\n");
            invoice.append("Author: ").append(oi.getBook().getAuthor()).append("\n");
            invoice.append("Price: ₹").append(oi.getPrice()).append("\n");
            invoice.append("Quantity: ").append(oi.getQuantity()).append("\n");
            invoice.append("Subtotal: ₹").append(oi.getPrice() * oi.getQuantity()).append("\n");
            invoice.append("-----------------------------------\n");
        }

        invoice.append("Total Amount: ₹").append(order.getTotal()).append("\n\n");
        invoice.append("Delivery Address:\n");
        invoice.append(order.getDeliveryName()).append("\n");
        invoice.append(order.getDeliveryAddress()).append("\n");
        invoice.append(order.getDeliveryCity()).append(" - ").append(order.getDeliveryPincode()).append("\n\n");

        invoice.append("Thank you for shopping with us!\n");

        emailService.sendEmail(
                user.getEmail(),
                "Order Placed Successfully – Invoice #" + order.getId(),
                invoice.toString()
        );

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Order placed successfully");
        response.put("orderId", order.getId());

        return response;
    }

    // ------------------------------------------------------
    // BUY NOW (single book)
    // ------------------------------------------------------
    @PostMapping("/buy-now/{bookId}")
    @Transactional
    public String buyNow(Principal p, @PathVariable Long bookId,
                         @RequestParam(defaultValue = "1") int qty) {

        User user = userRepo.findByUsername(p.getName()).orElseThrow();
        Book book = bookRepo.findById(bookId).orElseThrow();

        if (book.getStock() < qty) throw new RuntimeException("Out of stock!");

        book.setStock(book.getStock() - qty);
        bookRepo.save(book);

        Order order = new Order(user, book.getPrice() * qty, LocalDateTime.now());
        order.setStatus(OrderStatus.PENDING);
        orderRepo.save(order);

        OrderItem oi = new OrderItem();
        oi.setBook(book);
        oi.setQuantity(qty);
        oi.setPrice(book.getPrice());
        oi.setOrder(order);
        orderItemRepo.save(oi);

        order.getOrderItems().add(oi);
        orderRepo.save(order);

        return "Order placed! Order ID = " + order.getId();
    }

    // ------------------------------------------------------
    // CUSTOMER: my orders
    // ------------------------------------------------------
    @GetMapping("/my")
    public List<Order> myOrders(Principal p) {
        User user = userRepo.findByUsername(p.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        return orderRepo.findByUserId(user.getId());
    }

    // CUSTOMER: order detail
    @GetMapping("/my/{orderId}")
    public Order myOrderDetail(Principal p, @PathVariable Long orderId) {
        User user = userRepo.findByUsername(p.getName()).orElseThrow();
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (!order.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Not authorized");
        }
        return order;
    }

    // ADMIN: all orders
    @GetMapping("/admin/all")
    public List<Order> allOrders() {
        return orderRepo.findAll();
    }

    // ADMIN: update status
    @PutMapping("/admin/{orderId}/status")
    public String updateStatus(@PathVariable Long orderId, @RequestParam OrderStatus status) {
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setStatus(status);
        orderRepo.save(order);
        return "Status updated to " + status;
    }

    @GetMapping("/admin/{orderId}")
    public Order getOrderDetail(@PathVariable Long orderId) {
        return orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
    }

    @GetMapping("/{orderId}/items")
    public List<OrderItem> getOrderItems(@PathVariable Long orderId) {
        return orderItemRepo.findByOrderId(orderId);
    }

    @GetMapping("/checkout")
    public List<CartItem> checkout(Principal p) {
        User user = userRepo.findByUsername(p.getName()).orElseThrow();
        return cartRepo.findByUserId(user.getId());
    }

    // ------------------------------------------------------
    // COD PAYMENT CONFIRMATION
    // ------------------------------------------------------
    @Transactional
    @PutMapping("/cod/{orderId}")
    public String markCodPaid(Principal p, @PathVariable Long orderId) {

        User user = userRepo.findByUsername(p.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (!order.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Not authorized");
        }

        order.setStatus(OrderStatus.PAID);
        orderRepo.save(order);

        emailService.sendEmail(
                order.getUser().getEmail(),
                "Order Confirmed (COD)",
                "Hi " + order.getUser().getUsername() +
                        ",\n\nYour COD order #" + order.getId() +
                        " has been confirmed!"
        );

        return "COD order confirmed";
    }
//    @GetMapping("/admin/{orderId}")
//    public ResponseEntity<Order> getOrderForAdmin(@PathVariable Long orderId) {
//
//        Order order = orderRepo.findById(orderId)
//                .orElseThrow(() -> new RuntimeException("Order not found"));
//
//        return ResponseEntity.ok(order);
//    }


}
