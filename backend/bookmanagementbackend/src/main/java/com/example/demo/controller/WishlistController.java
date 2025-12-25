package com.example.demo.controller;

import com.example.demo.model.Book;
import com.example.demo.model.User;
import com.example.demo.model.WishlistItem;
import com.example.demo.repository.BookRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.repository.WishlistItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
@RequiredArgsConstructor
public class WishlistController {

    private final WishlistItemRepository wishlistRepo;
    private final UserRepository userRepo;
    private final BookRepository bookRepo;

    // GET /api/wishlist  -> all wishlist items of current user
    @GetMapping
    public List<WishlistItem> getMyWishlist(Principal p) {
        User user = userRepo.findByUsername(p.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        return wishlistRepo.findByUserId(user.getId());
    }

    // POST /api/wishlist/add?bookId=1
    @PostMapping("/add")
    public WishlistItem addToWishlist(@RequestParam Long bookId, Principal p) {
        User user = userRepo.findByUsername(p.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Book book = bookRepo.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        WishlistItem exists = wishlistRepo.findByUserIdAndBookId(user.getId(), bookId);
        if (exists != null) {
            return exists; // already in wishlist
        }

        WishlistItem item = new WishlistItem(user, book);
        return wishlistRepo.save(item);
    }

    // DELETE /api/wishlist/remove/{id}
    @DeleteMapping("/remove/{id}")
    public String remove(@PathVariable Long id, Principal p) {
        wishlistRepo.deleteById(id);
        return "Removed from wishlist";
    }
 // ✅ GET WISHLIST COUNT
    @GetMapping("/count")
    public Long getWishlistCount(Principal p) {
        User user = userRepo.findByUsername(p.getName()).orElseThrow();
        return wishlistRepo.countByUserId(user.getId());
    }

}
