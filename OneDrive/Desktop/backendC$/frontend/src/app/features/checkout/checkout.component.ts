import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CartService } from '@core/services/cart.service';
import { Cart, CartItem } from '@core/models/cart.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent implements OnInit {
  cart: Cart | null = null;
  isLoading = true;
  isPlacingOrder = false;
  errorMessage = '';
  fullName = '';
  phone = '';
  addressLine = '';
  city = '';

  constructor(private http: HttpClient, private cartService: CartService, private router: Router) {}

  ngOnInit(): void {
    this.cartService.getCart().subscribe({
      next: (data: Cart) => { this.cart = data; this.isLoading = false; },
      error: () => { this.isLoading = false; }
    });
  }

  get total(): number { return this.cart?.items?.reduce((s: number, i: CartItem) => s + i.quantity * i.unitPrice, 0) ?? 0; }

  placeOrder(): void {
    if (!this.fullName || !this.addressLine || !this.city) { this.errorMessage = 'Please fill in all required fields.'; return; }
    this.isPlacingOrder = true;
    this.errorMessage = '';
    const payload = { addressLine: this.addressLine, city: this.city, country: 'Vietnam', isDefault: true };
    this.http.post<{ id: number }>('http://localhost:5200/api/Account/addresses', payload).subscribe({
      next: (addr: { id: number }) => {
        this.http.post('http://localhost:5200/api/Order/checkout', { addressId: addr.id }).subscribe({
          next: () => { this.cartService.cartItemCount.set(0); this.cartService.currentCart.set(null); this.isPlacingOrder = false; this.router.navigate(['/orders']); },
          error: (err: { error?: string }) => { this.isPlacingOrder = false; this.errorMessage = err.error || 'Checkout failed.'; }
        });
      },
      error: () => {
        this.http.post('http://localhost:5200/api/Order/checkout', { addressId: 1 }).subscribe({
          next: () => { this.cartService.cartItemCount.set(0); this.cartService.currentCart.set(null); this.isPlacingOrder = false; this.router.navigate(['/orders']); },
          error: (err: { error?: string }) => { this.isPlacingOrder = false; this.errorMessage = err.error || 'Checkout failed.'; }
        });
      }
    });
  }
}
