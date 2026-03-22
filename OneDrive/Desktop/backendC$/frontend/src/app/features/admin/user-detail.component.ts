import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="p-8 max-w-4xl mx-auto">
      <div class="flex items-center space-x-4 mb-8">
        <a routerLink="/admin/users" class="p-2 bg-gray-100 rounded-xl text-gray-400 hover:text-indigo-600 transition-all">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M10 19l-7-7m0 0l7-7m-7 7h18" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>
        </a>
        <h2 class="text-3xl font-black text-gray-800 tracking-tight">User Details</h2>
      </div>

      <div *ngIf="user()" class="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
        <div class="h-32 bg-gradient-to-r from-indigo-600 to-purple-600"></div>
        <div class="px-12 pb-12">
           <div class="relative -mt-16 mb-8 flex items-end justify-between">
              <div class="w-32 h-32 bg-white rounded-3xl p-2 shadow-2xl">
                 <div class="w-full h-full bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300 font-black text-5xl">
                    {{user().name.charAt(0)}}
                 </div>
              </div>
              <div class="flex space-x-3 mb-4">
                 <button class="px-6 py-2 bg-red-50 text-red-600 rounded-xl font-bold hover:bg-red-100 transition-all">Deactivate Account</button>
                 <button class="px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">Reset Password</button>
              </div>
           </div>

           <div class="grid grid-cols-2 gap-12">
              <div class="space-y-6">
                 <div>
                    <h3 class="text-xs font-black text-gray-300 uppercase tracking-widest mb-1 text-right">Full Name</h3>
                    <p class="text-2xl font-bold text-gray-800 text-right">{{user().name}}</p>
                 </div>
                 <div>
                    <h3 class="text-xs font-black text-gray-300 uppercase tracking-widest mb-1 text-right">Email Address</h3>
                    <p class="text-xl font-medium text-gray-500 text-right">{{user().email}}</p>
                 </div>
              </div>
              <div class="space-y-6">
                 <div>
                    <h3 class="text-xs font-black text-gray-300 uppercase tracking-widest mb-1">Assigned Role</h3>
                    <span [class]="'px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest ' + (user().role === 'Admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700')">
                      {{user().role}}
                    </span>
                 </div>
                 <div>
                    <h3 class="text-xs font-black text-gray-300 uppercase tracking-widest mb-1">Registration Date</h3>
                    <p class="text-lg font-bold text-gray-800">{{user().createdAt | date:'fullDate'}}</p>
                 </div>
              </div>
           </div>
           
           <div class="mt-12 pt-12 border-t border-gray-50 bg-gray-50/50 -mx-12 px-12 rounded-b-[40px]">
              <h3 class="text-sm font-black text-gray-400 uppercase tracking-widest mb-6">Recent Activity Log</h3>
              <div class="space-y-4">
                 <div class="flex items-center p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
                    <div class="w-10 h-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center mr-4">
                       <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>
                    </div>
                    <p class="text-sm text-gray-600 font-medium">Logged in successfully from <span class="text-gray-900 border-b border-gray-200">192.168.1.1</span></p>
                    <span class="ml-auto text-xs text-gray-300 font-bold">2 Hours Ago</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  `
})
export class UserDetailComponent implements OnInit {
  user = signal<any>(null);

  constructor(private http: HttpClient, private route: ActivatedRoute) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.http.get<any>(`http://localhost:5200/api/UserAdmin/${id}`).subscribe(data => this.user.set(data));
  }
}
