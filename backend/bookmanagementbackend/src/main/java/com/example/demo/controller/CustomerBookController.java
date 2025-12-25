package com.example.demo.controller;

import java.util.List;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.Book;
import com.example.demo.repository.BookRepository;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/customer/books")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class CustomerBookController {

    private final BookRepository repo;

    @GetMapping
    public List<Book> search(@RequestParam(required = false) String search) {
        if (search == null || search.isBlank()) return repo.findAll();
        return repo.findByNameContainingIgnoreCase(search);
    }
    @GetMapping("/{id}")
    public Book getBookById(@PathVariable Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found"));
    }

}
