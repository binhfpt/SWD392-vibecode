import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

interface Review {
  id: number;
  productId: number;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

@Component({
  selector: 'app-review-management',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      <div class="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
        <h2 class="text-xl font-bold text-gray-800">Feedback Management</h2>
        <span class="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
          Total Reviews: {{ reviews().length }}
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead class="bg-gray-50 text-gray-600 text-xs uppercase font-semibold">
            <tr>
              <th class="px-6 py-3 border-b">ID</th>
              <th class="px-6 py-3 border-b">User</th>
              <th class="px-6 py-3 border-b">Rating</th>
              <th class="px-6 py-3 border-b">Comment</th>
              <th class="px-6 py-3 border-b">Date</th>
              <th class="px-6 py-3 border-b text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="text-sm text-gray-600 divide-y divide-gray-200">
            <tr *ngFor="let review of reviews()" class="hover:bg-gray-50 transition-colors">
              <td class="px-6 py-4">#{{ review.id }}</td>
              <td class="px-6 py-4 font-medium text-gray-800">{{ review.userName }}</td>
              <td class="px-6 py-4 text-amber-500 font-bold">
                <span class="flex items-center">
                  {{ review.rating }} <span class="ml-1 text-xs">⭐</span>
                </span>
              </td>
              <td class="px-6 py-4 max-w-xs truncate">{{ review.comment }}</td>
              <td class="px-6 py-4">{{ review.createdAt | date:'short' }}</td>
              <td class="px-6 py-4 text-right">
                <button (click)="deleteReview(review.id)" 
                        class="px-3 py-1 bg-rose-100 text-rose-600 rounded hover:bg-rose-200 transition-colors text-xs font-semibold">
                  Remove
                </button>
              </td>
            </tr>
            <tr *ngIf="reviews().length === 0">
              <td colspan="6" class="px-6 py-10 text-center text-gray-400 italic">No feedback found.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class ReviewManagementComponent implements OnInit {
  private http = inject(HttpClient);
  reviews = signal<Review[]>([]);

  ngOnInit() {
    this.loadReviews();
  }

  loadReviews() {
    this.http.get<Review[]>('http://localhost:5200/api/Review/admin/all').subscribe({
      next: (data) => this.reviews.set(data),
      error: (err) => console.error('Failed to load reviews', err)
    });
  }

  deleteReview(id: number) {
    if (confirm('Are you sure you want to remove this feedback?')) {
      this.http.delete(`http://localhost:5200/api/Review/admin/${id}`).subscribe({
        next: () => {
          this.reviews.set(this.reviews().filter(r => r.id !== id));
        },
        error: (err) => alert('Delete failed: ' + err.message)
      });
    }
  }
}
