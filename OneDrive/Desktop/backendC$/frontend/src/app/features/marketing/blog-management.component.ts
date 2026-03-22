import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-blog-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="p-8">
      <div class="flex justify-between items-center mb-8">
        <div>
          <h2 class="text-2xl font-bold text-gray-800">Blog Categories</h2>
          <p class="text-gray-500 text-sm">Organize your posts into meaningful groups.</p>
        </div>
        <button (click)="openModal()" class="bg-orange-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-orange-700 transition-all shadow-lg shadow-orange-200">
          + New Category
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div *ngFor="let b of blogs()" class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all group">
          <div class="flex justify-between items-start">
            <div class="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 mb-4 group-hover:bg-orange-600 group-hover:text-white transition-all">
               <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 7h10M7 12h10m-10 5h10" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>
            </div>
            <div class="flex space-x-2">
              <button (click)="editBlog(b)" class="p-2 text-gray-400 hover:text-orange-600 transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>
              </button>
            </div>
          </div>
          <h3 class="text-lg font-bold text-gray-800 mb-1">{{b.title}}</h3>
          <p class="text-xs text-gray-400 font-medium uppercase">{{b.postCount}} Posts</p>
          <div class="mt-4 flex items-center">
            <span [class]="'w-2 h-2 rounded-full mr-2 ' + (b.isActive ? 'bg-green-500' : 'bg-gray-300')"></span>
            <span class="text-sm text-gray-600">{{b.isActive ? 'Visible to public' : 'Draft mode'}}</span>
          </div>
        </div>
      </div>

      <!-- Modal Placeholder -->
      <div *ngIf="showModal" class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl animate-in fade-in zoom-in duration-200">
           <h3 class="text-2xl font-bold mb-6 text-gray-800">{{isEdit ? 'Edit Category' : 'New Blog Category'}}</h3>
           <div class="space-y-4">
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-1">Title</label>
                <input [(ngModel)]="currentBlog.title" type="text" class="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-orange-500 outline-none transition-all">
              </div>
              <div class="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
                 <input [(ngModel)]="currentBlog.isActive" type="checkbox" id="active" class="w-5 h-5 text-orange-600 focus:ring-orange-500 border-gray-300 rounded">
                 <label for="active" class="text-sm font-bold text-gray-700">Display this category publicly</label>
              </div>
           </div>
           <div class="flex space-x-3 mt-8">
              <button (click)="showModal=false" class="flex-1 px-4 py-3 border border-gray-200 rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition-all">Cancel</button>
              <button (click)="saveBlog()" class="flex-1 px-4 py-3 bg-orange-600 text-white rounded-xl font-bold hover:bg-orange-700 transition-all shadow-lg shadow-orange-100">Save Category</button>
           </div>
        </div>
      </div>
    </div>
  `
})
export class BlogManagementComponent implements OnInit {
  blogs = signal<any[]>([]);
  showModal = false;
  isEdit = false;
  currentBlog: any = { title: '', isActive: true };

  constructor(private http: HttpClient) {}

  ngOnInit() { this.loadBlogs(); }

  loadBlogs() {
    this.http.get<any[]>('http://localhost:5200/api/Blog/admin/all').subscribe(data => this.blogs.set(data));
  }

  openModal() {
    this.isEdit = false;
    this.currentBlog = { title: '', isActive: true };
    this.showModal = true;
  }

  editBlog(b: any) {
    this.isEdit = true;
    this.currentBlog = { ...b };
    this.showModal = true;
  }

  saveBlog() {
    const obs = this.isEdit 
      ? this.http.put(`http://localhost:5200/api/Blog/${this.currentBlog.id}`, this.currentBlog)
      : this.http.post('http://localhost:5200/api/Blog', this.currentBlog);
    
    obs.subscribe({
      next: () => {
        this.loadBlogs();
        this.showModal = false;
      },
      error: () => alert('Operation failed.')
    });
  }
}
