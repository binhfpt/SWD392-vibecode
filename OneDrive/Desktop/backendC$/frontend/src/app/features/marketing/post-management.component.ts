import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-post-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="p-8">
      <div class="flex justify-between items-center mb-8">
        <div>
          <h2 class="text-2xl font-bold text-gray-800">Blog Posts</h2>
          <p class="text-gray-500 text-sm">Write and publish articles for your audience.</p>
        </div>
        <button (click)="openModal()" class="bg-orange-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-orange-700 transition-all shadow-lg">
          + Write New Post
        </button>
      </div>

      <div class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <table class="w-full text-left">
          <thead class="bg-gray-50/50 border-b border-gray-100">
            <tr>
              <th class="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Post Info</th>
              <th class="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Blog</th>
              <th class="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Status</th>
              <th class="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Date</th>
              <th class="px-8 py-4"></th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            <tr *ngFor="let p of posts()" class="hover:bg-gray-50/50 transition-colors">
              <td class="px-8 py-4">
                <div class="flex items-center space-x-4">
                   <img *ngIf="p.imageUrl" [src]="p.imageUrl" class="w-10 h-10 rounded-lg object-cover bg-gray-100 border border-gray-100">
                   <div *ngIf="!p.imageUrl" class="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600 uppercase font-bold text-xs">P</div>
                   <div>
                      <p class="font-bold text-gray-800 line-clamp-1">{{p.title}}</p>
                      <p class="text-xs text-gray-400 line-clamp-1 truncate max-w-[200px]">{{p.content}}</p>
                   </div>
                </div>
              </td>
              <td class="px-8 py-4">
                 <span class="text-sm font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">{{p.blogTitle}}</span>
              </td>
              <td class="px-8 py-4">
                 <span [class]="'px-3 py-1 rounded-full text-xs font-black uppercase tracking-tighter ' + (p.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500')">
                    {{p.isActive ? 'Published' : 'Draft'}}
                 </span>
              </td>
              <td class="px-8 py-4 text-sm text-gray-500 font-medium">
                {{p.createdAt | date:'shortDate'}}
              </td>
              <td class="px-8 py-4 text-right">
                <button (click)="editPost(p)" class="p-2 text-gray-400 hover:text-orange-600 transition-colors">
                   <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Editor Modal -->
      <div *ngIf="showModal" class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl w-full max-w-2xl p-8 shadow-2xl animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-auto">
           <h3 class="text-2xl font-bold mb-6 text-gray-800">{{isEdit ? 'Edit Article' : 'Compose Post'}}</h3>
           <div class="grid grid-cols-2 gap-6">
              <div class="col-span-2">
                <label class="block text-sm font-bold text-gray-700 mb-1">Title</label>
                <input [(ngModel)]="currentPost.title" type="text" placeholder="Engaging headline..." class="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-orange-500 outline-none transition-all">
              </div>
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-1">Blog Category</label>
                <select [(ngModel)]="currentPost.blogId" class="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-orange-500 outline-none transition-all">
                  <option [value]="b.id" *ngFor="let b of blogs()">{{b.title}}</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-1">Feature Image URL</label>
                <input [(ngModel)]="currentPost.imageUrl" type="text" placeholder="https://..." class="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-orange-500 outline-none transition-all">
              </div>
              <div class="col-span-2">
                <label class="block text-sm font-bold text-gray-700 mb-1">Content</label>
                <textarea [(ngModel)]="currentPost.content" rows="6" placeholder="Tell your story..." class="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-orange-500 outline-none transition-all"></textarea>
              </div>
              <div class="col-span-2 flex items-center space-x-3 p-4 bg-orange-50 rounded-xl">
                 <input [(ngModel)]="currentPost.isActive" type="checkbox" id="post-active" class="w-5 h-5 text-orange-600 focus:ring-orange-500 border-gray-300 rounded">
                 <label for="post-active" class="text-sm font-bold text-orange-800">Publish this post immediately</label>
              </div>
           </div>
           <div class="flex space-x-3 mt-8">
              <button (click)="showModal=false" class="flex-1 px-4 py-3 border border-gray-200 rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition-all">Discard Draft</button>
              <button (click)="savePost()" class="flex-1 px-4 py-3 bg-orange-600 text-white rounded-xl font-bold hover:bg-orange-700 transition-all shadow-lg">Save & Close</button>
           </div>
        </div>
      </div>
    </div>
  `
})
export class PostManagementComponent implements OnInit {
  posts = signal<any[]>([]);
  blogs = signal<any[]>([]);
  showModal = false;
  isEdit = false;
  currentPost: any = { title: '', content: '', blogId: 0, isActive: true, imageUrl: '' };

  constructor(private http: HttpClient) {}

  ngOnInit() { 
    this.loadPosts(); 
    this.http.get<any[]>('http://localhost:5200/api/Blog/admin/all').subscribe(data => {
        this.blogs.set(data);
        if (data.length > 0) this.currentPost.blogId = data[0].id;
    });
  }

  loadPosts() {
    this.http.get<any[]>('http://localhost:5200/api/Post/admin/all').subscribe(data => this.posts.set(data));
  }

  openModal() {
    this.isEdit = false;
    this.currentPost = { title: '', content: '', blogId: this.blogs()[0]?.id || 0, isActive: true, imageUrl: '' };
    this.showModal = true;
  }

  editPost(p: any) {
    this.isEdit = true;
    this.currentPost = { ...p };
    this.showModal = true;
  }

  savePost() {
    const obs = this.isEdit 
      ? this.http.put(`http://localhost:5200/api/Post/${this.currentPost.id}`, this.currentPost)
      : this.http.post('http://localhost:5200/api/Post', this.currentPost);
    
    obs.subscribe({
      next: () => {
        this.loadPosts();
        this.showModal = false;
      },
      error: () => alert('Operation failed.')
    });
  }
}
