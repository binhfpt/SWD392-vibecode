import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-slider',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div *ngIf="sliders().length > 0" class="relative bg-gray-900 h-[500px] rounded-3xl overflow-hidden mb-16 shadow-2xl group">
      <!-- Slides -->
      <div class="h-full relative">
        <div *ngFor="let s of sliders(); let i = index" 
             [class]="'absolute inset-0 transition-all duration-1000 ease-in-out ' + (i === currentIndex() ? 'opacity-100 scale-100' : 'opacity-0 scale-105')">
           <img [src]="s.imageUrl" class="w-full h-full object-cover opacity-60">
           <div class="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <h2 class="text-5xl md:text-7xl font-black text-white mb-6 transform transition-all duration-700 delay-300" 
                  [class.translate-y-0]="i === currentIndex()" [class.translate-y-10]="i !== currentIndex()">
                {{s.title}}
              </h2>
              <a *ngIf="s.linkUrl" [routerLink]="s.linkUrl" 
                 class="px-10 py-4 bg-white text-gray-900 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-orange-600 hover:text-white transition-all shadow-xl hover:-translate-y-1 active:translate-y-0">
                 Explore Now
              </a>
           </div>
        </div>
      </div>

      <!-- Controls -->
      <div class="absolute bottom-10 left-0 right-0 flex justify-center space-x-3 z-20">
         <button *ngFor="let s of sliders(); let i = index" 
                 (click)="setIndex(i)"
                 [class]="'h-1.5 transition-all duration-500 rounded-full ' + (i === currentIndex() ? 'w-12 bg-white' : 'w-3 bg-white/30 hover:bg-white/50')">
         </button>
      </div>

      <!-- Navigation Arrows -->
      <button (click)="prev()" class="absolute left-8 top-1/2 -translate-y-1/2 w-14 h-14 rounded-2xl bg-black/20 backdrop-blur-md border border-white/10 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-white hover:text-gray-900 shadow-2xl">
         <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>
      </button>
      <button (click)="next()" class="absolute right-8 top-1/2 -translate-y-1/2 w-14 h-14 rounded-2xl bg-black/20 backdrop-blur-md border border-white/10 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-white hover:text-gray-900 shadow-2xl">
         <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>
      </button>
    </div>
  `
})
export class SliderComponent implements OnInit {
  sliders = signal<any[]>([]);
  currentIndex = signal(0);
  private interval: any;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any[]>('http://localhost:5200/api/Slider').subscribe(data => {
      this.sliders.set(data.filter(s => s.isActive));
      this.startAutoplay();
    });
  }

  startAutoplay() {
    this.interval = setInterval(() => this.next(), 6000);
  }

  setIndex(i: number) {
    this.currentIndex.set(i);
    clearInterval(this.interval);
    this.startAutoplay();
  }

  next() {
    if (this.sliders().length === 0) return;
    this.currentIndex.set((this.currentIndex() + 1) % this.sliders().length);
  }

  prev() {
    if (this.sliders().length === 0) return;
    this.currentIndex.set((this.currentIndex() - 1 + this.sliders().length) % this.sliders().length);
  }
}
