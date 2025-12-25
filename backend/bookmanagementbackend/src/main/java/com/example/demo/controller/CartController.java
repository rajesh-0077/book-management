
package com.example.demo.controller;

import java.security.Principal;
import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.example.demo.model.Book;
import com.example.demo.model.CartItem;
import com.example.demo.model.User;
import com.example.demo.repository.BookRepository;
import com.example.demo.repository.CartItemRepository;
import com.example.demo.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartItemRepository cartRepo;
    private final UserRepository userRepo;
    private final BookRepository bookRepo;

    // 🛒 VIEW CART
    @GetMapping
    public List<CartItem> get(Principal p) {
        User user = userRepo.findByUsername(p.getName()).get();
        return cartRepo.findByUserId(user.getId());
    }

    // ➕ ADD TO CART
    @PostMapping("/add")
    public CartItem add(@RequestParam Long bookId,
                        @RequestParam Integer quantity,
                        Principal p) {

        User user = userRepo.findByUsername(p.getName()).get();
        Book book = bookRepo.findById(bookId).orElseThrow();

        CartItem exists = cartRepo.findByUserIdAndBookId(user.getId(), bookId);

        if (exists != null) {
            exists.setQuantity(exists.getQuantity() + quantity);
            return cartRepo.save(exists);
        }

        CartItem item = new CartItem(null, user, book, quantity);
        return cartRepo.save(item);
    }

    // ➕ INCREASE QUANTITY
    @PostMapping("/increase/{id}")
    public CartItem increase(@PathVariable Long id, Principal p) {
        CartItem item = cartRepo.findById(id).orElseThrow();
        item.setQuantity(item.getQuantity() + 1);
        return cartRepo.save(item);
    }

    // ➖ DECREASE QUANTITY
    @PostMapping("/decrease/{id}")
    public String decrease(@PathVariable Long id, Principal p) {
        CartItem item = cartRepo.findById(id).orElseThrow();

        if (item.getQuantity() <= 1) {
            cartRepo.deleteById(id);
            return "Item removed";
        }

        item.setQuantity(item.getQuantity() - 1);
        cartRepo.save(item);
        return "Quantity decreased";
    }

    // ❌ REMOVE ITEM FROM CART
    @DeleteMapping("/remove/{id}")
    public String remove(@PathVariable Long id, Principal p) {
        cartRepo.deleteById(id);
        return "Item removed";
    }
 // ✅ GET CART COUNT
    @GetMapping("/count")
    public Long getCartCount(Principal p) {
        User user = userRepo.findByUsername(p.getName()).orElseThrow();
        return cartRepo.countByUserId(user.getId());
    }

}
