import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ProductService } from '@core/services/product.service';
import { CartService } from '@core/services/cart.service';
import { AuthService } from '@core/services/auth.service';
import { Product, ProductImage, ProductVariant } from '@core/models/product.model';
import { signal } from '@angular/core';

interface Review {
  id: number;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './product-detail.component.html'
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  selectedVariant: ProductVariant | null = null;
  selectedImage: string = '';
  quantity = 1;
  isLoading = true;
  addedToCart = false;
  reviews = signal<Review[]>([]);
  averageRating = signal<number>(0);
  ratingDistribution = signal<number[]>(new Array(5).fill(0));
  newReview = { rating: 5, comment: '' };

  constructor(
    private route: ActivatedRoute, 
    private productService: ProductService, 
    private cartService: CartService,
    public authService: AuthService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProductById(id).subscribe({
      next: (data: Product) => {
        this.product = data;
        if (data.images && data.images.length > 0) {
          const primary = data.images.find((i: ProductImage) => i.isPrimary) ?? data.images[0];
          this.selectedImage = primary.imageUrl;
        } else { this.selectedImage = 'https://placehold.co/600x600/e0e7ff/4f46e5?text=No+Image'; }
        if (data.variants && data.variants.length > 0) this.selectedVariant = data.variants[0];
        this.loadReviews(id);
        this.isLoading = false;
      },
      error: () => { this.isLoading = false; }
    });
  }

  loadReviews(productId: number): void {
    this.http.get<Review[]>(`http://localhost:5200/api/Review/product/${productId}`).subscribe({
      next: (data) => {
        this.reviews.set(data);
        this.calculateStats(data);
      },
      error: (err) => console.error('Failed to load reviews', err)
    });
  }

  calculateStats(reviews: Review[]): void {
    if (reviews.length === 0) {
      this.averageRating.set(0);
      this.ratingDistribution.set(new Array(5).fill(0));
      return;
    }
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    this.averageRating.set(sum / reviews.length);

    const dist = new Array(5).fill(0);
    reviews.forEach(r => {
      if (r.rating >= 1 && r.rating <= 5) dist[r.rating - 1]++;
    });
    this.ratingDistribution.set([...dist].reverse()); // 5 stars first
  }

  submitReview(): void {
    if (!this.product) return;
    if (!this.newReview.comment.trim()) {
      alert('Please enter a comment.');
      return;
    }

    const payload = { 
      productId: this.product.id, 
      rating: this.newReview.rating, 
      comment: this.newReview.comment 
    };

    this.http.post('http://localhost:5200/api/Review', payload).subscribe({
      next: () => {
        this.loadReviews(this.product!.id);
        this.newReview = { rating: 5, comment: '' };
        alert('Thank you for your feedback!');
      },
      error: (err) => alert(err.status === 401 ? 'Please login to submit feedback.' : 'Failed to submit feedback.')
    });
  }

  selectVariant(v: ProductVariant): void { this.selectedVariant = v; }
  selectImage(url: string): void { this.selectedImage = url; }
  changeQty(delta: number): void { this.quantity = Math.max(1, this.quantity + delta); }

  addToCart(): void {
    if (!this.selectedVariant) { console.warn('No variant selected'); return; }
    console.log('Adding to cart:', { variantId: this.selectedVariant.id, quantity: this.quantity });
    this.cartService.addToCart(this.selectedVariant.id, this.quantity).subscribe({
      next: (cart) => { 
        console.log('Cart updated:', cart);
        this.addedToCart = true; 
        setTimeout(() => this.addedToCart = false, 2000); 
      },
      error: (err) => { 
        console.error('Add to cart failed', err);
        alert(err.status === 401 ? 'Please login to add items to cart.' : 'Failed to add item to cart.'); 
      }
    });
  }

  getPrice(): number { return this.selectedVariant ? this.selectedVariant.price : (this.product?.basePrice ?? 0); }
}
