import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '@core/services/product.service';
import { Product, ProductImage } from '@core/models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './product-list.component.html'
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchQuery = '';
  isLoading = true;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (data: Product[]) => { this.products = data; this.filteredProducts = data; this.isLoading = false; },
      error: () => { this.isLoading = false; }
    });
  }

  onSearch(): void {
    const q = this.searchQuery.trim().toLowerCase();
    this.filteredProducts = this.products.filter(p => p.name.toLowerCase().includes(q));
  }

  getPrimaryImage(product: Product): string {
    if (!product.images || product.images.length === 0) return 'https://placehold.co/400x400/e0e7ff/4f46e5?text=No+Image';
    const primary = product.images.find((i: ProductImage) => i.isPrimary);
    return primary ? primary.imageUrl : product.images[0].imageUrl;
  }
}
