import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { PostListComponent } from '../post-list/post-list.component';

@Component({
  selector: 'app-blog-list',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, PostListComponent],
  template: `
    <div class="py-12 px-6">
      <div class="max-w-7xl mx-auto">
        <header class="text-center mb-16">
          <h1 class="text-5xl font-black text-gray-900 mb-4 tracking-tighter">Our Stories</h1>
          <p class="text-lg text-gray-500 max-w-2xl mx-auto">Discover the latest trends, tech news, and lifestyle tips from our expert editorial team.</p>
        </header>

        <div class="flex flex-col md:flex-row gap-12">
          <!-- Sidebar: Categories -->
          <aside class="md:w-64 space-y-6">
             <div>
                <h3 class="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Categories</h3>
                <nav class="space-y-2">
                   <a routerLink="/blogs" [routerLinkActiveOptions]="{exact: true}" routerLinkActive="bg-indigo-600 text-white shadow-lg"
                      class="block px-6 py-3 rounded-2xl text-gray-600 hover:bg-gray-100 transition-all font-bold">
                      All Articles
                   </a>
                   <a *ngFor="let b of blogs()" [routerLink]="['/blogs', b.id]" routerLinkActive="bg-indigo-600 text-white shadow-lg"
                      class="block px-6 py-3 rounded-2xl text-gray-600 hover:bg-gray-100 transition-all font-bold">
                      {{b.title}}
                   </a>
                </nav>
             </div>
             
             <div class="bg-indigo-900 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
                <div class="relative z-10">
                   <h4 class="font-bold text-xl mb-4">Newsletter</h4>
                   <p class="text-indigo-200 text-sm mb-6">Get the best stories delivered weekly to your inbox.</p>
                   <input type="email" placeholder="Email address" class="w-full px-4 py-3 bg-white/10 rounded-xl border border-white/20 text-white placeholder-indigo-300 mb-3 outline-none focus:bg-white/20 transition-all">
                   <button class="w-full py-3 bg-white text-indigo-900 rounded-xl font-black text-sm uppercase tracking-wider hover:bg-indigo-50 transition-all">Subscribe</button>
                </div>
                <div class="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
             </div>
          </aside>

          <!-- Main Content: Post List -->
          <div class="flex-1">
             <router-outlet></router-outlet>
             
             <!-- Default view when no blog ID is selected -->
             <ng-container *ngIf="isRoot()">
                <app-post-list></app-post-list>
             </ng-container>
          </div>
        </div>
      </div>
    </div>
  `
})
export class BlogListComponent implements OnInit {
  blogs = signal<any[]>([]);

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any[]>('http://localhost:5200/api/Blog').subscribe(data => this.blogs.set(data));
  }

  isRoot() {
    return window.location.pathname === '/blogs';
  }
}
