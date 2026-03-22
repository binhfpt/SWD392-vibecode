import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div class="bg-gradient-to-br from-indigo-500 to-indigo-600 p-6 rounded-2xl text-white shadow-lg">
        <h3 class="text-indigo-100 text-sm font-medium uppercase tracking-wider mb-2">Total Orders</h3>
        <p class="text-3xl font-bold">24</p>
      </div>
      <div class="bg-gradient-to-br from-emerald-500 to-emerald-600 p-6 rounded-2xl text-white shadow-lg">
        <h3 class="text-emerald-100 text-sm font-medium uppercase tracking-wider mb-2">Sales Revenue</h3>
        <p class="text-3xl font-bold">$12,450</p>
      </div>
      <div class="bg-gradient-to-br from-amber-500 to-amber-600 p-6 rounded-2xl text-white shadow-lg">
        <h3 class="text-amber-100 text-sm font-medium uppercase tracking-wider mb-2">Active Products</h3>
        <p class="text-3xl font-bold">128</p>
      </div>
    </div>

    <div class="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
      <h2 class="text-2xl font-bold text-gray-800 mb-4">Welcome to Admin Dashboard</h2>
      <p class="text-gray-600 leading-relaxed mb-6">
        This is your central command center. From here, you can manage orders, monitor store performance, 
        and moderate customer feedback to ensure high service standards.
      </p>
      
      <div class="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <div class="flex">
          <div class="flex-shrink-0">
            <span class="text-blue-500">ℹ️</span>
          </div>
          <div class="ml-3">
            <p class="text-sm text-blue-700">
              New feedback moderation tools are now available in the <strong>Manage Feedback</strong> section.
            </p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AdminDashboardComponent {}
