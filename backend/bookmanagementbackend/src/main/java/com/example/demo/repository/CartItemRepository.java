
package com.example.demo.repository;

import com.example.demo.model.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {

    List<CartItem> findByUserId(Long userId);

    CartItem findByUserIdAndBookId(Long userId, Long bookId);

    // ❌ Oracle breaks on auto-query: existsByBookId()
    // ✅ Replace with JPQL COUNT query
    @Query("SELECT COUNT(c) > 0 FROM CartItem c WHERE c.book.id = :bookId")
    boolean existsByBookId(@Param("bookId") Long bookId);

    // ❌ Auto deleteByBookId causes Oracle join error
    // ✅ Manual JPQL delete
    @Modifying
    @Transactional
    @Query("DELETE FROM CartItem c WHERE c.book.id = :bookId")
    void deleteByBookId(@Param("bookId") Long bookId);

    void deleteByUserId(Long userId);
    long countByUserId(Long userId);

}
