import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Cart } from '../models/cart.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = 'http://localhost:5200/api/Cart';
  
  currentCart = signal<Cart | null>(null);
  cartItemCount = signal<number>(0);

  constructor(private http: HttpClient) {}

  getCart(): Observable<Cart> {
    return this.http.get<Cart>(this.apiUrl).pipe(
      tap(cart => this.updateCartState(cart))
    );
  }

  addToCart(variantId: number, quantity: number): Observable<Cart> {
    return this.http.post<Cart>(`${this.apiUrl}/items`, { variantId, quantity }).pipe(
      tap({
        next: (cart) => this.updateCartState(cart),
        error: (err) => console.error('CartService.addToCart error:', err)
      })
    );
  }

  private updateCartState(cart: Cart) {
    this.currentCart.set(cart);
    const count = cart.items ? cart.items.reduce((sum, item) => sum + item.quantity, 0) : 0;
    this.cartItemCount.set(count);
  }
}
