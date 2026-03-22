import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-slider-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="p-8">
      <div class="flex justify-between items-center mb-8">
        <div>
          <h2 class="text-2xl font-bold text-gray-800">Home Slider</h2>
          <p class="text-gray-500 text-sm">Manage the big promotional carousels on the homepage.</p>
        </div>
        <button (click)="openModal()" class="bg-orange-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-orange-700 transition-all shadow-lg">
          + Add Slide
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div *ngFor="let s of sliders()" class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all group flex flex-col">
          <div class="relative aspect-[21/9] overflow-hidden bg-gray-100">
             <img [src]="s.imageUrl" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
             <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <h3 class="text-white font-bold text-xl">{{s.title}}</h3>
             </div>
             <div class="absolute top-4 right-4 flex space-x-2">
                <button (click)="editSlider(s)" class="w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-gray-600 hover:text-orange-600 shadow-xl transition-all">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>
                </button>
                <button (click)="deleteSlider(s.id)" class="w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-gray-600 hover:text-red-600 shadow-xl transition-all">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>
                </button>
             </div>
          </div>
          <div class="p-6">
            <div class="flex justify-between items-center">
              <div>
                 <p class="text-xs font-black text-gray-300 uppercase tracking-widest mb-1">Order: {{s.displayOrder}}</p>
                 <span [class]="'px-2 py-0.5 rounded text-[10px] font-black uppercase ' + (s.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400')">
                    {{s.isActive ? 'Active' : 'Hidden'}}
                 </span>
              </div>
              <a *ngIf="s.linkUrl" [href]="s.linkUrl" target="_blank" class="text-xs font-bold text-orange-600 hover:underline">Target Link</a>
            </div>
          </div>
        </div>
      </div>

      <!-- Slider Modal -->
      <div *ngIf="showModal" class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl animate-in fade-in zoom-in duration-200">
           <h3 class="text-2xl font-bold mb-6 text-gray-800">{{isEdit ? 'Edit Slide' : 'New Hero Slide'}}</h3>
           <div class="space-y-4">
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-1">Slide Title</label>
                <input [(ngModel)]="currentSlider.title" type="text" placeholder="Summer Collection..." class="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-orange-500 outline-none transition-all">
              </div>
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-1">Image URL</label>
                <input [(ngModel)]="currentSlider.imageUrl" type="text" placeholder="https://..." class="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-orange-500 outline-none transition-all">
              </div>
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-1">Target Link (Optional)</label>
                <input [(ngModel)]="currentSlider.linkUrl" type="text" placeholder="/products/sale" class="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-orange-500 outline-none transition-all">
              </div>
              <div class="grid grid-cols-2 gap-4">
                 <div>
                    <label class="block text-sm font-bold text-gray-700 mb-1">Display Order</label>
                    <input [(ngModel)]="currentSlider.displayOrder" type="number" class="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-orange-500 outline-none transition-all">
                 </div>
                 <div class="flex items-center space-x-3 pt-6">
                    <input [(ngModel)]="currentSlider.isActive" type="checkbox" id="slide-active" class="w-5 h-5 text-orange-600 focus:ring-orange-500 border-gray-300 rounded">
                    <label for="slide-active" class="text-sm font-bold text-gray-700">Active</label>
                 </div>
              </div>
           </div>
           <div class="flex space-x-3 mt-8">
              <button (click)="showModal=false" class="flex-1 px-4 py-3 border border-gray-200 rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition-all">Cancel</button>
              <button (click)="saveSlider()" class="flex-1 px-4 py-3 bg-orange-600 text-white rounded-xl font-bold hover:bg-orange-700 transition-all shadow-lg">Save Slide</button>
           </div>
        </div>
      </div>
    </div>
  `
})
export class SliderManagementComponent implements OnInit {
  sliders = signal<any[]>([]);
  showModal = false;
  isEdit = false;
  currentSlider: any = { title: '', imageUrl: '', linkUrl: '', displayOrder: 0, isActive: true };

  constructor(private http: HttpClient) {}

  ngOnInit() { this.loadSliders(); }

  loadSliders() {
    this.http.get<any[]>('http://localhost:5200/api/Slider').subscribe(data => this.sliders.set(data));
  }

  openModal() {
    this.isEdit = false;
    this.currentSlider = { title: '', imageUrl: '', linkUrl: '', displayOrder: this.sliders().length + 1, isActive: true };
    this.showModal = true;
  }

  editSlider(s: any) {
    this.isEdit = true;
    this.currentSlider = { ...s };
    this.showModal = true;
  }

  saveSlider() {
    const obs = this.isEdit 
      ? this.http.put(`http://localhost:5200/api/Slider/${this.currentSlider.id}`, this.currentSlider)
      : this.http.post('http://localhost:5200/api/Slider', this.currentSlider);
    
    obs.subscribe({
      next: () => {
        this.loadSliders();
        this.showModal = false;
      },
      error: () => alert('Operation failed.')
    });
  }

  deleteSlider(id: number) {
    if (confirm('Delete this slide?')) {
      this.http.delete(`http://localhost:5200/api/Slider/${id}`).subscribe(() => this.loadSliders());
    }
  }
}
