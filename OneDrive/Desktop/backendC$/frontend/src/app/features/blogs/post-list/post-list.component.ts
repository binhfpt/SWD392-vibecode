import { Component, OnInit, signal, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div *ngFor="let p of posts()" class="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-gray-50 flex flex-col group cursor-pointer" [routerLink]="['/posts', p.id]">
        <div class="relative aspect-video overflow-hidden bg-gray-100">
           <img *ngIf="p.imageUrl" [src]="p.imageUrl" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
           <div class="absolute top-4 left-4">
              <span class="px-3 py-1 bg-white/90 backdrop-blur rounded-full text-xs font-black text-indigo-600 shadow-sm uppercase tracking-widest">{{p.blogTitle}}</span>
           </div>
        </div>
        <div class="p-8 flex-grow">
           <div class="flex justify-between items-center mb-3">
              <span class="text-xs font-bold text-gray-400 uppercase tracking-widest">{{p.createdAt | date:'longDate'}}</span>
           </div>
           <h2 class="text-2xl font-black text-gray-800 mb-4 group-hover:text-indigo-600 transition-colors leading-tight">{{p.title}}</h2>
           <p class="text-gray-500 line-clamp-3 leading-relaxed mb-6">{{p.content}}</p>
           <div class="mt-auto flex items-center text-indigo-600 font-black text-sm uppercase tracking-widest space-x-2">
              <span>Read Full Story</span>
              <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 8l4 4m0 0l-4 4m4-4H3" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>
           </div>
        </div>
      </div>
      
      <div *ngIf="posts().length === 0" class="col-span-full py-20 text-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-100">
         <p class="text-gray-400 font-bold text-xl mb-2">No stories found yet.</p>
         <p class="text-sm text-gray-300">Check back soon for fresh content from this category.</p>
      </div>
    </div>
  `
})
export class PostListComponent implements OnInit, OnDestroy {
  posts = signal<any[]>([]);
  private sub?: Subscription;

  constructor(private http: HttpClient, private route: ActivatedRoute) {}

  ngOnInit() {
    this.sub = this.route.params.subscribe(params => {
      const blogId = params['id'];
      this.loadPosts(blogId);
    });
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }

  loadPosts(blogId?: number) {
    const url = blogId 
      ? `http://localhost:5200/api/Post/blog/${blogId}`
      : 'http://localhost:5200/api/Post';
    
    this.http.get<any[]>(url).subscribe(data => this.posts.set(data));
  }
}
