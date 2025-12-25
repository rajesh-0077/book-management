
package com.example.demo.repository;

import com.example.demo.model.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

    List<OrderItem> findByBookId(Long bookId);

    List<OrderItem> findByOrderId(Long orderId);

    // Oracle-safe exists by book id as JPQL
    @Query("SELECT COUNT(o) > 0 FROM OrderItem o WHERE o.book.id = :bookId")
    boolean existsByBookId(@Param("bookId") Long bookId);
}
