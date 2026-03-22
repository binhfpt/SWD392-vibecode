import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-profile-overview',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
      <h2 class="text-2xl font-bold text-gray-900 mb-6">Account Overview</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Full Name</label>
          <p class="text-lg font-semibold text-gray-800">{{ user()?.name }}</p>
        </div>
        <div>
          <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Email Address</label>
          <p class="text-lg font-semibold text-gray-800">{{ user()?.email }}</p>
        </div>
        <div>
          <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Member Since</label>
          <p class="text-lg font-semibold text-gray-800">March 2024</p>
        </div>
      </div>
      
      <div class="mt-12 p-6 bg-indigo-50/50 rounded-2xl border border-indigo-100">
        <h3 class="font-bold text-indigo-900 mb-2">Need help?</h3>
        <p class="text-sm text-indigo-700">If you have any issues with your account or orders, please contact our support team at support&#64;osshop.com.</p>
      </div>
    </div>
  `
})
export class ProfileOverviewComponent {
  authService = inject(AuthService);
  user = this.authService.currentUser;
}
