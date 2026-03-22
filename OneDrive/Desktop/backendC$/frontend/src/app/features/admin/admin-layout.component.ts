import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="flex h-screen bg-gray-100">
      <!-- Sidebar -->
      <aside class="w-64 bg-slate-900 text-white flex-shrink-0">
        <div class="p-6">
          <h2 class="text-2xl font-bold text-indigo-400">Admin Panel</h2>
        </div>
        <nav class="mt-6">
          <a routerLink="/admin/dashboard" routerLinkActive="bg-slate-800 border-l-4 border-indigo-500" 
             class="flex items-center px-6 py-3 text-gray-300 hover:bg-slate-800 hover:text-white transition-colors">
            <span class="mr-3">📊</span> Dashboard
          </a>
          <a routerLink="/admin/products" routerLinkActive="bg-slate-800 border-l-4 border-indigo-500" 
             class="flex items-center px-6 py-3 text-gray-300 hover:bg-slate-800 hover:text-white transition-colors">
            <span class="mr-3">📦</span> Manage Products
          </a>
          <a routerLink="/admin/orders" routerLinkActive="bg-slate-800 border-l-4 border-indigo-500" 
             class="flex items-center px-6 py-3 text-gray-300 hover:bg-slate-800 hover:text-white transition-colors">
            <span class="mr-3">🚚</span> Manage Orders
          </a>
          <a routerLink="/admin/reviews" routerLinkActive="bg-slate-800 border-l-4 border-indigo-500" 
             class="flex items-center px-6 py-3 text-gray-300 hover:bg-slate-800 hover:text-white transition-colors">
            <span class="mr-3">💬</span> Manage Feedback
          </a>
          <div class="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest bg-slate-900/50">System</div>
          <a routerLink="/admin/users" routerLinkActive="bg-slate-800 border-l-4 border-indigo-500" 
             class="flex items-center px-6 py-3 text-gray-300 hover:bg-slate-800 hover:text-white transition-colors">
            <span class="mr-3">👤</span> Manage Users
          </a>
          <a routerLink="/admin/customers" routerLinkActive="bg-slate-800 border-l-4 border-indigo-500" 
             class="flex items-center px-6 py-3 text-gray-300 hover:bg-slate-800 hover:text-white transition-colors">
            <span class="mr-3">💎</span> Customer Insights
          </a>
          <a routerLink="/admin/settings" routerLinkActive="bg-slate-800 border-l-4 border-indigo-500" 
             class="flex items-center px-6 py-3 text-gray-300 hover:bg-slate-800 hover:text-white transition-colors">
            <span class="mr-3">⚙️</span> System Settings
          </a>
          <a routerLink="/" class="flex items-center px-6 py-3 mt-10 text-gray-400 hover:text-white hover:bg-slate-800 transition-colors">
            <span class="mr-3">🏠</span> Return to Shop
          </a>
        </nav>
      </aside>

      <!-- Main Content -->
      <div class="flex-1 flex flex-col overflow-hidden">
        <header class="bg-white shadow-sm h-16 flex items-center justify-between px-8 border-b border-gray-200">
          <h1 class="text-xl font-semibold text-gray-800">Administrator Console</h1>
          <div class="flex items-center gap-4">
            <span class="text-sm text-gray-500">Welcome, <strong>Admin</strong></span>
            <div class="h-8 w-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-bold uppercase cursor-pointer hover:bg-indigo-600 transition-all">A</div>
          </div>
        </header>

        <main class="flex-1 overflow-y-auto p-8">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      height: 100vh;
    }
  `]
})
export class AdminLayoutComponent {}
