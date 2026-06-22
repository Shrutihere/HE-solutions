import { Component, OnInit } from '@angular/core';
import { Product } from '../product.model';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  searchQuery: string = '';
  minPrice: number | undefined;
  maxPrice: number | undefined;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe(products => {
      this.products = products;
    });
  }

  searchProducts(): void {
    this.productService.searchProducts(this.searchQuery).subscribe(products => {
      this.products = products;
    });
  }

  filterProductsByPriceRange(): void {
    this.productService
      .filterProductsByPriceRange(this.minPrice ?? 0, this.maxPrice ?? Infinity)
      .subscribe(products => {
        this.products = products;
      });
  }

  resetFilters(): void {
    this.searchQuery = '';
    this.minPrice = undefined;
    this.maxPrice = undefined;
    this.loadProducts();
  }

  deleteProduct(productId: number): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(productId).subscribe(() => {
        this.loadProducts();
      });
    }
  }
}
