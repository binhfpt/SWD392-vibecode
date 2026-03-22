import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-edit-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 max-w-2xl">
      <h2 class="text-2xl font-bold text-gray-800 mb-6">Edit Profile</h2>
      <div class="space-y-6">
        <div class="flex items-center space-x-6 mb-8">
           <div class="w-20 h-20 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 font-bold text-3xl shadow-inner uppercase">
              {{auth.currentUser()?.name?.charAt(0)}}
           </div>
           <div>
              <p class="text-sm font-bold text-gray-500 uppercase tracking-widest">Profile Picture</p>
              <button class="mt-1 text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors">Change Photo</button>
           </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div>
              <label class="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
              <input [(ngModel)]="profile.name" type="text" class="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-indigo-500 outline-none transition-all">
           </div>
           <div>
              <label class="block text-sm font-bold text-gray-400 mb-2">Email Address (Read Only)</label>
              <input [value]="profile.email" type="email" disabled class="w-full px-4 py-3 bg-gray-100 border border-transparent rounded-xl text-gray-400 cursor-not-allowed outline-none">
           </div>
        </div>

        <div class="pt-6 border-t border-gray-50 flex justify-end">
           <button (click)="saveProfile()" class="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
              Save Changes
           </button>
        </div>
      </div>
    </div>
  `
})
export class EditProfileComponent implements OnInit {
  profile = { name: '', email: '' };

  constructor(public auth: AuthService, private http: HttpClient) {}

  ngOnInit() {
    const user = this.auth.currentUser();
    if (user) {
      this.profile = { name: user.name, email: user.email };
    }
  }

  saveProfile() {
    this.http.put('http://localhost:5200/api/UserAdmin/profile', { name: this.profile.name }).subscribe({
      next: () => {
        // Update local user state
        const user = this.auth.currentUser();
        if (user) {
          const updated = { ...user, name: this.profile.name };
          localStorage.setItem('user', JSON.stringify(updated));
          this.auth.currentUser.set(updated);
        }
        alert('Profile updated successfully!');
      },
      error: () => alert('Failed to update profile.')
    });
  }
}
