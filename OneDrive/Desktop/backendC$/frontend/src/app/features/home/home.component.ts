import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '@core/services/product.service';
import { Product, ProductImage } from '@core/models/product.model';

import { SliderComponent } from '@shared/components/slider/slider.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, SliderComponent],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  products: Product[] = [];
  isLoading = true;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (data: Product[]) => {
        this.products = data.slice(0, 8);
        this.isLoading = false;
      },
      error: () => { this.isLoading = false; }
    });
  }

  getPrimaryImage(product: Product): string {
    if (!product.images || product.images.length === 0) {
      return 'https://placehold.co/400x400/e0e7ff/4f46e5?text=No+Image';
    }
    const primary = product.images.find((i: ProductImage) => i.isPrimary);
    return primary ? primary.imageUrl : product.images[0].imageUrl;
  }
}
