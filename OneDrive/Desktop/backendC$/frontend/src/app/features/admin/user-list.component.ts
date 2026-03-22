import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="p-8">
      <div class="flex justify-between items-center mb-8">
        <h2 class="text-3xl font-black text-gray-800 tracking-tight">User Management</h2>
        <div class="flex space-x-3">
           <button class="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">Add New User</button>
        </div>
      </div>

      <div class="bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-gray-50/50 border-b border-gray-100">
              <th class="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">User Profile</th>
              <th class="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Access Level</th>
              <th class="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest text-right">Activity</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            <tr *ngFor="let u of users()" class="hover:bg-gray-50/50 transition-colors group cursor-pointer" [routerLink]="['/admin/users', u.id]">
              <td class="px-8 py-6">
                <div class="flex items-center">
                  <div class="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center font-black text-xl mr-4 shadow-inner">
                    {{u.name.charAt(0)}}
                  </div>
                  <div>
                    <div class="font-bold text-gray-800 text-lg group-hover:text-indigo-600 transition-colors">{{u.name}}</div>
                    <div class="text-sm text-gray-400 font-medium">{{u.email}}</div>
                  </div>
                </div>
              </td>
              <td class="px-8 py-6">
                <span [class]="'px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ' + (u.role === 'Admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700')">
                  {{u.role}}
                </span>
              </td>
              <td class="px-8 py-6 text-right">
                <div class="text-sm font-bold text-gray-700 mb-1">Joined {{u.createdAt | date:'MMM d, yyyy'}}</div>
                <div class="text-[10px] font-black text-indigo-500 uppercase tracking-widest flex items-center justify-end">
                   View Details 
                   <svg class="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 7l5 5m0 0l-5 5m5-5H6" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class UserListComponent implements OnInit {
  users = signal<any[]>([]);
  constructor(private http: HttpClient) {}
  ngOnInit() {
    this.http.get<any[]>('http://localhost:5200/api/UserAdmin/all').subscribe(data => this.users.set(data));
  }
}
