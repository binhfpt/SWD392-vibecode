import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AccountService } from '@core/services/account.service';
import { WishlistItem } from '@core/models/account.model';
import { CartService } from '@core/services/cart.service';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './wishlist.component.html'
})
export class WishlistComponent implements OnInit {
  wishlist: WishlistItem[] = [];
  isLoading = true;

  constructor(
    private accountService: AccountService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.loadWishlist();
  }

  loadWishlist(): void {
    this.accountService.getWishlist().subscribe({
      next: (data) => {
        this.wishlist = data;
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

  removeFromWishlist(id: number): void {
    const item = this.wishlist.find(i => i.id === id);
    if (!item) return;
    
    this.accountService.toggleWishlist(item.productId).subscribe({
      next: () => {
        this.wishlist = this.wishlist.filter(i => i.id !== id);
      }
    });
  }

  addToCart(productId: number): void {
    // Note: We need a variant id to add to cart. For simplicity, we might just navigate to detail
    // or if the backend WishlistDTO included a default variantId.
    // For now, let's just navigate to product detail to choose variant.
  }
}
