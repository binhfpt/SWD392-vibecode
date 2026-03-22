import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-marketing-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="flex h-screen bg-gray-50">
      <!-- Sidebar -->
      <aside class="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div class="p-6">
          <div class="flex items-center space-x-3 mb-8">
            <div class="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center text-white shadow-lg">
              <span class="text-xl font-bold">M</span>
            </div>
            <span class="text-xl font-bold text-gray-800 tracking-tight">Marketing</span>
          </div>
          
          <nav class="space-y-1">
            <a routerLink="/marketing/blogs" routerLinkActive="bg-orange-50 text-orange-600 shadow-sm"
               class="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 transition-all">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>
              <span class="font-medium">Blogs</span>
            </a>
            <a routerLink="/marketing/posts" routerLinkActive="bg-orange-50 text-orange-600 shadow-sm"
               class="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 transition-all">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>
              <span class="font-medium">Posts</span>
            </a>
            <a routerLink="/marketing/sliders" routerLinkActive="bg-orange-50 text-orange-600 shadow-sm"
               class="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 transition-all">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>
              <span class="font-medium">Sliders</span>
            </a>
          </nav>
        </div>
        
        <div class="mt-auto p-6 border-t border-gray-100">
          <a routerLink="/" class="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-red-50 hover:text-red-600 transition-all">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>
            <span class="font-medium">Exit Dashboard</span>
          </a>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="flex-1 overflow-auto bg-gray-50/50">
        <header class="bg-white border-b border-gray-100 px-8 py-4 flex justify-between items-center sticky top-0 z-10">
          <h1 class="text-xl font-bold text-gray-800">Content Management</h1>
          <div class="flex items-center space-x-4">
             <div class="text-right">
                <p class="text-sm font-bold text-gray-800">{{auth.currentUser()?.name}}</p>
                <p class="text-xs text-orange-600 uppercase font-black tracking-tighter">{{auth.currentUser()?.role}}</p>
             </div>
             <div class="w-10 h-10 bg-gray-100 rounded-full border-2 border-white shadow-sm overflow-hidden text-sm flex items-center justify-center font-black">
                {{auth.currentUser()?.name?.charAt(0)}}
             </div>
          </div>
        </header>
        <router-outlet></router-outlet>
      </main>
    </div>
  `
})
export class MarketingLayoutComponent {
  constructor(public auth: AuthService) {}
}
