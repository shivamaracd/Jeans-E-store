import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Cart, CartItem, AddToCartRequest, UpdateCartItemRequest } from '../models/cart.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = `${environment.apiUrl}`;
  private cartSubject = new BehaviorSubject<Cart | null>(null);
  public cart$ = this.cartSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadCart();
  }

  private loadCart(): void {
    // For now, we'll simulate a cart. In a real app, this would load from localStorage or API
    const emptyCart: Cart = {
      id: '1',
      items: [],
      subtotal: 0,
      tax: 0,
      shipping: 0,
      discount: 0,
      total: 0,
      itemCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.cartSubject.next(emptyCart);
  }

  getCart(): Observable<Cart | null> {
    return this.cart$;
  }

  getCartItemCount(): Observable<number> {
    return this.cart$.pipe(
      map(cart => cart?.itemCount || 0)
    );
  }

  addToCart(request: AddToCartRequest): Observable<Cart> {
    return this.http.post<Cart>(`${this.apiUrl}/cart`, request);
  }

  updateCartItem(request: UpdateCartItemRequest): Observable<Cart> {
    return this.http.put<Cart>(`${this.apiUrl}/cart/${request.itemId}`, request);
  }

  removeFromCart(itemId: string): Observable<Cart> {
    return this.http.delete<Cart>(`${this.apiUrl}/cart/${itemId}`);
  }

  clearCart(): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/cart`);
  }

  // Local methods for immediate UI updates
  addItemToCart(item: CartItem): void {
    const currentCart = this.cartSubject.value;
    if (currentCart) {
      const existingItemIndex = currentCart.items.findIndex(
        cartItem => cartItem.productId === item.productId && cartItem.variantId === item.variantId
      );

      if (existingItemIndex > -1) {
        currentCart.items[existingItemIndex].quantity += item.quantity;
        currentCart.items[existingItemIndex].total = 
          currentCart.items[existingItemIndex].quantity * currentCart.items[existingItemIndex].price;
      } else {
        currentCart.items.push(item);
      }

      this.recalculateCart(currentCart);
      this.cartSubject.next(currentCart);
    }
  }

  private recalculateCart(cart: Cart): void {
    cart.subtotal = cart.items.reduce((sum, item) => sum + item.total, 0);
    cart.itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    cart.tax = cart.subtotal * 0.1; // 10% tax
    cart.shipping = cart.subtotal > 500 ? 0 : 50; // Free shipping over ₹500
    cart.total = cart.subtotal + cart.tax + cart.shipping - cart.discount;
    cart.updatedAt = new Date().toISOString();
  }
}
