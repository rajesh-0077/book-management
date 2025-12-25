
package com.example.demo.controller;

import com.example.demo.model.Book;
import com.example.demo.repository.BookRepository;
import com.example.demo.repository.CartItemRepository;
import com.example.demo.repository.OrderItemRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/admin/books")
@RequiredArgsConstructor
public class AdminBookController {

    private final BookRepository bookRepo;
    private final CartItemRepository cartRepo;
    //private final CartItemRepository cartRepo;
    private final OrderItemRepository orderItemRepo;

    // ⭐ GET ALL BOOKS
    @GetMapping
    public List<Book> all() {
        return bookRepo.findAll();
    }

    // ⭐ CREATE BOOK (with image)
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Book createBook(
            @RequestParam String name,
            @RequestParam String author,
            @RequestParam Double price,
            @RequestParam Integer stock,
            @RequestParam(required = false) MultipartFile image
    ) throws IOException {

        Book book = new Book();
        book.setName(name);
        book.setAuthor(author);
        book.setPrice(price);
        book.setStock(stock);

        // Save image file
        if (image != null && !image.isEmpty()) {
            String uploadsDir = "uploads";
            Path uploadPath = Paths.get(uploadsDir);

            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            String extension = "";
            String originalName = image.getOriginalFilename();
            if (originalName != null && originalName.contains(".")) {
                extension = originalName.substring(originalName.lastIndexOf("."));
            }

            String fileName = UUID.randomUUID() + extension;
            Path filePath = uploadPath.resolve(fileName);

            Files.copy(image.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            book.setImageUrl("/images/" + fileName);
        }

        return bookRepo.save(book);
    }

    // ⭐ UPDATE book (no image update now)
//    @PutMapping("/{id}")
//    public ResponseEntity<Book> update(
//            @PathVariable Long id,
//            @RequestBody Book b
//    ) {
//        return bookRepo.findById(id)
//                .map(old -> {
//                    old.setName(b.getName());
//                    old.setAuthor(b.getAuthor());
//                    old.setPrice(b.getPrice());
//                    old.setStock(b.getStock());
//
//                    return ResponseEntity.ok(bookRepo.save(old));
//                })
//                .orElse(ResponseEntity.notFound().build());
//    }
    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Book> updateBook(
            @PathVariable Long id,
            @RequestParam String name,
            @RequestParam String author,
            @RequestParam Double price,
            @RequestParam Integer stock,
            @RequestParam(required = false) MultipartFile image
    ) throws IOException {

        return bookRepo.findById(id)
                .map(book -> {
                    book.setName(name);
                    book.setAuthor(author);
                    book.setPrice(price);
                    book.setStock(stock);

                    try {
                        if (image != null && !image.isEmpty()) {

                            String uploadsDir = "uploads";
                            Path uploadPath = Paths.get(uploadsDir);

                            if (!Files.exists(uploadPath)) {
                                Files.createDirectories(uploadPath);
                            }

                            String extension = "";
                            String originalName = image.getOriginalFilename();
                            if (originalName != null && originalName.contains(".")) {
                                extension = originalName.substring(originalName.lastIndexOf("."));
                            }

                            String fileName = UUID.randomUUID() + extension;
                            Path filePath = uploadPath.resolve(fileName);

                            Files.copy(image.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

                            book.setImageUrl("/images/" + fileName);
                        }
                    } catch (IOException e) {
                        throw new RuntimeException(e);
                    }

                    return ResponseEntity.ok(bookRepo.save(book));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // ⭐ DELETE book safely
//    @DeleteMapping("/{id}")
//    public ResponseEntity<?> deleteBook(@PathVariable Long id) {
//
//        // ❌ 1. Stop delete if book has order history
//        if (orderItemRepo.existsByBookId(id)) {
//            return ResponseEntity.status(409)
//                    .body("❌ Cannot delete this book! It has past orders.");
//        }
//
//        // ✔️ 2. If book is in carts, remove all cart entries
//        if (cartRepo.existsByBookId(id)) {
//            cartRepo.deleteByBookId(id);
//        }
//
//        // ✔️ 3. Now safe to delete the book
//        bookRepo.deleteById(id);
//
//        return ResponseEntity.ok("Book deleted successfully");
//    }
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteBook(@PathVariable Long id) {

        // Remove from cart if present
        if (cartRepo.existsByBookId(id)) {
            cartRepo.deleteByBookId(id);
        }

        // Remove from order items also (force delete)
        if (orderItemRepo.existsByBookId(id)) {
            orderItemRepo.deleteAll(orderItemRepo.findByBookId(id));
        }

        // Delete book
        if (!bookRepo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        bookRepo.deleteById(id);

        return ResponseEntity.ok("Book deleted successfully");
    }

}
