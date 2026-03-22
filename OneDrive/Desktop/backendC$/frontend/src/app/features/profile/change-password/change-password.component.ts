import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 max-w-xl">
      <h2 class="text-2xl font-bold text-gray-800 mb-6">Security Settings</h2>
      <p class="text-gray-500 text-sm mb-8 font-medium">Keep your account safe by updating your password regularly.</p>
      
      <div class="space-y-6">
        <div>
          <label class="block text-sm font-bold text-gray-700 mb-2">Current Password</label>
          <input [(ngModel)]="pwdData.oldPassword" type="password" class="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-indigo-500 outline-none transition-all shadow-inner">
        </div>

        <div class="grid grid-cols-1 gap-6">
           <div>
              <label class="block text-sm font-bold text-gray-700 mb-2">New Password</label>
              <input [(ngModel)]="pwdData.newPassword" type="password" class="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-indigo-500 outline-none transition-all shadow-inner">
           </div>
           <div>
              <label class="block text-sm font-bold text-gray-700 mb-2">Confirm New Password</label>
              <input [(ngModel)]="confirmPassword" type="password" class="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-indigo-500 outline-none transition-all shadow-inner">
           </div>
        </div>

        <div class="pt-6 border-t border-gray-50 flex justify-end">
           <button (click)="changePassword()" class="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
              Update Password
           </button>
        </div>
      </div>
    </div>
  `
})
export class ChangePasswordComponent {
  pwdData = { oldPassword: '', newPassword: '' };
  confirmPassword = '';

  constructor(private http: HttpClient) {}

  changePassword() {
    if (this.pwdData.newPassword !== this.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    this.http.put('http://localhost:5200/api/UserAdmin/change-password', this.pwdData).subscribe({
      next: () => {
        this.pwdData = { oldPassword: '', newPassword: '' };
        this.confirmPassword = '';
        alert('Password changed successfully!');
      },
      error: () => alert('Invalid current password or update failed.')
    });
  }
}
