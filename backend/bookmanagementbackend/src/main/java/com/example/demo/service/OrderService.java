//package com.example.demo.service;
//
//import com.example.demo.dto.OrderDto;
//import com.example.demo.model.*;
//import com.example.demo.repository.OrderRepository;
//import com.example.demo.repository.UserRepository;
//import com.fasterxml.jackson.core.JsonProcessingException;
//import com.fasterxml.jackson.databind.ObjectMapper;
//import lombok.RequiredArgsConstructor;
//import org.springframework.stereotype.Service;
//import org.springframework.transaction.annotation.Transactional;
//
//import java.math.BigDecimal;
//import java.time.LocalDateTime;
//import java.util.List;
//import java.util.stream.Collectors;
//
//@Service
//@RequiredArgsConstructor
//public class OrderService {
//
//    private final OrderRepository orderRepository;
//    private final UserRepository userRepository;
//    private final CartService cartService;   // 🟡 use whatever you named
//    private final ObjectMapper objectMapper = new ObjectMapper();
//
//    @Transactional
//    public Order placeOrder(String username) {
//        User user = userRepository.findByUsername(username)
//                .orElseThrow(() -> new RuntimeException("User not found"));
//
//        // 1️⃣ Get cart items for this user
//        List<CartItem> cartItems = cartService.getCartItems(user); // adapt to your method
//
//        if (cartItems.isEmpty()) {
//            throw new RuntimeException("Cart is empty");
//        }
//
//        // 2️⃣ Compute total
//        BigDecimal total = cartItems.stream()
//                .map(ci -> ci.getBook().getPrice().multiply(
//                        BigDecimal.valueOf(ci.getQuantity())))
//                .reduce(BigDecimal.ZERO, BigDecimal::add);
//
//        // 3️⃣ Convert cart items to JSON snapshot
//        List<Object> itemsSnapshot = cartItems.stream()
//                .map(ci -> new CartItemSnapshot(
//                        ci.getBook().getId(),
//                        ci.getBook().getTitle(),
//                        ci.getQuantity(),
//                        ci.getBook().getPrice()
//                ))
//                .collect(Collectors.toList());
//
//        String itemsJson;
//        try {
//            itemsJson = objectMapper.writeValueAsString(itemsSnapshot);
//        } catch (JsonProcessingException e) {
//            throw new RuntimeException("Failed to serialize items", e);
//        }
//
//        // 4️⃣ Create Order
//        Order order = Order.builder()
//                .user(user)
//                .createdAt(LocalDateTime.now())
//                .totalAmount(total)
//                .status(OrderStatus.PENDING)
//                .itemsJson(itemsJson)
//                .build();
//
//        Order saved = orderRepository.save(order);
//
//        // 5️⃣ Clear cart
//        cartService.clearCart(user); // adapt to your method
//
//        return saved;
//    }
//
//    public List<OrderDto> getMyOrders(String username) {
//        User user = userRepository.findByUsername(username)
//                .orElseThrow(() -> new RuntimeException("User not found"));
//
//        return orderRepository.findByUserOrderByCreatedAtDesc(user)
//                .stream().map(this::toDto).toList();
//    }
//
//    public List<OrderDto> getAllOrders() {
//        return orderRepository.findAllByOrderByCreatedAtDesc()
//                .stream().map(this::toDto).toList();
//    }
//
//    public OrderDto updateStatus(Long orderId, OrderStatus status) {
//        Order order = orderRepository.findById(orderId)
//                .orElseThrow(() -> new RuntimeException("Order not found"));
//
//        order.setStatus(status);
//        return toDto(orderRepository.save(order));
//    }
//
//    private OrderDto toDto(Order o) {
//        OrderDto dto = new OrderDto();
//        dto.setId(o.getId());
//        dto.setCreatedAt(o.getCreatedAt());
//        dto.setStatus(o.getStatus());
//        dto.setTotalAmount(o.getTotalAmount());
//        dto.setItemsJson(o.getItemsJson());
//        dto.setUsername(o.getUser().getUsername());
//        return dto;
//    }
//
//    // Small inner helper class for JSON snapshot
//    private record CartItemSnapshot(Long bookId, String title, int qty, java.math.BigDecimal price) {}
//}
