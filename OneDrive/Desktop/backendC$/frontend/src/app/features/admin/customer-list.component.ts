import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6">
      <h2 class="text-2xl font-bold mb-6">Customer List</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div *ngFor="let c of customers()" class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-indigo-200 transition-all">
          <div class="flex items-center space-x-4">
            <div class="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-lg">
              {{c.name.charAt(0)}}
            </div>
            <div>
              <h3 class="font-bold text-gray-800">{{c.name}}</h3>
              <p class="text-sm text-gray-500">{{c.email}}</p>
            </div>
          </div>
          <div class="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
            <span class="text-xs text-gray-400">Joined {{c.createdAt | date:'mediumDate'}}</span>
            <button class="text-sm font-semibold text-indigo-600 hover:text-indigo-700">View History</button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class CustomerListComponent implements OnInit {
  customers = signal<any[]>([]);
  constructor(private http: HttpClient) {}
  ngOnInit() {
    this.http.get<any[]>('http://localhost:5200/api/UserAdmin/customers').subscribe(data => this.customers.set(data));
  }
}
