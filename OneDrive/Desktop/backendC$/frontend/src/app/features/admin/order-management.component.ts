import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

interface Order {
  id: number;
  userId: number;
  totalAmount: number;
  status: string;
  createdAt: string;
}

@Component({
  selector: 'app-order-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      <div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
        <h2 class="text-xl font-bold text-gray-800">Global Orders</h2>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead class="bg-gray-50 text-gray-600 text-xs uppercase font-semibold">
            <tr>
              <th class="px-6 py-3 border-b">Order ID</th>
              <th class="px-6 py-3 border-b">Total</th>
              <th class="px-6 py-3 border-b">Status</th>
              <th class="px-6 py-3 border-b">Date</th>
              <th class="px-6 py-3 border-b text-right">Update Status</th>
            </tr>
          </thead>
          <tbody class="text-sm text-gray-600 divide-y divide-gray-200">
            <tr *ngFor="let order of orders()" class="hover:bg-gray-50 transition-colors">
              <td class="px-6 py-4 font-medium text-indigo-600">ORD-{{ order.id }}</td>
              <td class="px-6 py-4 font-bold text-gray-800">\${{ order.totalAmount | number:'1.2-2' }}</td>
              <td class="px-6 py-4">
                <span [ngClass]="{
                  'bg-blue-100 text-blue-700': order.status === 'Pending',
                  'bg-amber-100 text-amber-700': order.status === 'Shipped',
                  'bg-emerald-100 text-emerald-700': order.status === 'Delivered',
                  'bg-rose-100 text-rose-700': order.status === 'Cancelled'
                }" class="px-2 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  {{ order.status }}
                </span>
              </td>
              <td class="px-6 py-4">{{ order.createdAt | date:'medium' }}</td>
              <td class="px-6 py-4 text-right">
                <select [ngModel]="order.status" (ngModelChange)="updateStatus(order.id, \$event)"
                        class="px-3 py-1 bg-gray-50 border border-gray-300 rounded-lg text-xs outline-none focus:ring-2 focus:ring-indigo-500">
                  <option value="Pending">Pending</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class OrderManagementComponent implements OnInit {
  private http = inject(HttpClient);
  orders = signal<Order[]>([]);

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.http.get<Order[]>('http://localhost:5200/api/Order/admin/all').subscribe({
      next: (data) => this.orders.set(data),
      error: (err) => console.error(err)
    });
  }

  updateStatus(id: number, newStatus: string) {
    this.http.put(`http://localhost:5200/api/Order/admin/${id}/status`, `"${newStatus}"`, {
      headers: { 'Content-Type': 'application/json' }
    }).subscribe({
      next: () => {
        const updated = this.orders().map(o => o.id === id ? { ...o, status: newStatus } : o);
        this.orders.set(updated);
      },
      error: (err) => alert('Update failed: ' + err.message)
    });
  }
}
