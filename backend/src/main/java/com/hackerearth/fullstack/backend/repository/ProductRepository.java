package com.hackerearth.fullstack.backend.repository;

import java.util.List;
import com.hackerearth.fullstack.backend.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByPriceBetween(Long minPrice, Long maxPrice);
    List<Product> findByNameContainingIgnoreCase(String name);
}
