package com.example.demo.controller;

import com.example.demo.model.Book;
import com.example.demo.model.OrderItem;
import com.example.demo.repository.BookRepository;
import com.example.demo.repository.OrderItemRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/admin/sales")
@RequiredArgsConstructor
public class AdminSalesController {

    private final OrderItemRepository orderItemRepo;
    private final BookRepository bookRepo;

    @GetMapping("/report")
    public List<Map<String, Object>> getSalesReport() {

        List<Book> books = bookRepo.findAll();
        List<Map<String, Object>> report = new ArrayList<>();

        for (Book b : books) {
            List<OrderItem> soldItems = orderItemRepo.findByBookId(b.getId());

            int soldQty = soldItems.stream().mapToInt(i -> i.getQuantity()).sum();

            Map<String, Object> data = new HashMap<>();
            data.put("bookName", b.getName());
            data.put("sold", soldQty);
            data.put("remaining", b.getStock());

            report.add(data);
        }

        return report;
    }
}
