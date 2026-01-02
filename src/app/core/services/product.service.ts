import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Product, ProductListResponse, FilterOptions, Category } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {}

  getProducts(filters?: FilterOptions, page: number = 1, limit: number = 20): Observable<Product[]> {
    let params = new HttpParams()
      .set('_page', page.toString())
      .set('_limit', limit.toString());

    if (filters) {
      if (filters.gender?.length) {
        filters.gender.forEach(gender => {
          params = params.append('gender', gender);
        });
      }
      if (filters.category?.length) {
        filters.category.forEach(category => {
          params = params.append('category', category);
        });
      }
      if (filters.priceMin !== undefined) {
        params = params.set('price_gte', filters.priceMin.toString());
      }
      if (filters.priceMax !== undefined) {
        params = params.set('price_lte', filters.priceMax.toString());
      }
      if (filters.isOnSale) {
        params = params.set('isOnSale', 'true');
      }
      if (filters.isNewArrival) {
        params = params.set('isNewArrival', 'true');
      }
    }

    return this.http.get<Product[]>(`${this.apiUrl}/products`, { params });
  }

  getProduct(id: string): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/products/${id}`);
  }

  searchProducts(query: string, page: number = 1, limit: number = 20): Observable<Product[]> {
    const params = new HttpParams()
      .set('q', query)
      .set('_page', page.toString())
      .set('_limit', limit.toString());

    return this.http.get<Product[]>(`${this.apiUrl}/products`, { params });
  }

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.apiUrl}/categories`);
  }

  getFeaturedProducts(limit: number = 8): Observable<Product[]> {
    const params = new HttpParams()
      .set('isFeatured', 'true')
      .set('_limit', limit.toString());

    return this.http.get<Product[]>(`${this.apiUrl}/products`, { params });
  }

  getNewArrivals(limit: number = 8): Observable<Product[]> {
    const params = new HttpParams()
      .set('isNewArrival', 'true')
      .set('_limit', limit.toString());

    return this.http.get<Product[]>(`${this.apiUrl}/products`, { params });
  }

  getSaleProducts(limit: number = 8): Observable<Product[]> {
    const params = new HttpParams()
      .set('isOnSale', 'true')
      .set('_limit', limit.toString());

    return this.http.get<Product[]>(`${this.apiUrl}/products`, { params });
  }
}
