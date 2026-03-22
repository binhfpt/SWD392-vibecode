import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CartService } from '@core/services/cart.service';
import { Cart, CartItem } from '@core/models/cart.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.component.html'
})
export class CartComponent implements OnInit {
  cart: Cart | null = null;
  isLoading = true;
  isRemoving: { [key: number]: boolean } = {};

  constructor(
    private http: HttpClient,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.cartService.getCart().subscribe({
      next: (data: Cart) => { this.cart = data; this.isLoading = false; },
      error: () => { this.isLoading = false; }
    });
  }

  removeItem(itemId: number): void {
    this.isRemoving[itemId] = true;
    this.http.delete<Cart>(`http://localhost:5200/api/cart/items/${itemId}`).subscribe({
      next: (updatedCart: Cart) => {
        this.cart = updatedCart;
        this.cartService.currentCart.set(updatedCart);
        const count = updatedCart.items.reduce((s: number, i: CartItem) => s + i.quantity, 0);
        this.cartService.cartItemCount.set(count);
        delete this.isRemoving[itemId];
      }
    });
  }

  get totalItems(): number { return this.cart?.items?.reduce((s: number, i: CartItem) => s + i.quantity, 0) ?? 0; }
  get totalAmount(): number { return this.cart?.items?.reduce((s: number, i: CartItem) => s + i.quantity * i.unitPrice, 0) ?? 0; }
}
