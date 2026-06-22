import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from './product.model';

@Injectable({
    providedIn: 'root'
})

export class ProductService {

    PATH_NAME = window.location.pathname.split('/')[1];
    BACKEND_URL = 'https://' + window.location.host + '/' + this.PATH_NAME + '.backend'

    public apiUrl = this.BACKEND_URL + '/api/products';

    // private apiUrl = 'http://localhost:8000/api/products';

    constructor(private http: HttpClient) { }

    addProduct(product: Product): Observable<void> {
        return this.http.post<void>(this.apiUrl, product);
    }

    getProducts(): Observable<Product[]> {
        return this.http.get<Product[]>(this.apiUrl);
    }

    getProduct(id: number): Observable<Product> {
        const url = `${this.apiUrl}/${id}`;
        return this.http.get<Product>(url);
    }

    updateProduct(product: Product): Observable<void> {
        const url = `${this.apiUrl}/${product.id}`;
        return this.http.put<void>(url, product);
    }

    deleteProduct(id: number): Observable<void> {
        const url = `${this.apiUrl}/${id}`;
        return this.http.delete<void>(url);
    }

    searchProducts(query: string): Observable<Product[]> {
        const url = `${this.apiUrl}/search?query=${query}`;
        return this.http.get<Product[]>(url);
    }

    filterProductsByPriceRange(minPrice: number, maxPrice: number): Observable<Product[]> {
        const url = `${this.apiUrl}/filter?minPrice=${minPrice}&maxPrice=${maxPrice}`;
        return this.http.get<Product[]>(url);
    }
}
