package com.hackerearth.fullstack.backend.sample;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestMethodOrder;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.springframework.boot.test.context.SpringBootTest;

import com.hackerearth.fullstack.backend.controller.ProductController;
import com.hackerearth.fullstack.backend.model.Product;
import com.hackerearth.fullstack.backend.repository.ProductRepository;

@SpringBootTest
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
public class sampleTest {

    @Mock
    private ProductRepository productRepository;

    @InjectMocks
    private ProductController productController;

    @BeforeEach
    public void setup() {
        productRepository.deleteAll();
    }

    @Test
    @Order(1)
    public void testCreateProduct() {
        // Setup our mock repository
        Product product = new Product("Product 1", "Product 1 Description", 100L);
        when(productRepository.save(product)).thenReturn(product);

        // Execute the service call
        Product returnedProduct = productController.createProduct(product);

        // Assert the response
        assertNotNull(returnedProduct);
        assertEquals("Product 1", returnedProduct.getName());
        assertEquals("Product 1 Description", returnedProduct.getDescription());
        assertEquals(100L, returnedProduct.getPrice());
    }

}
