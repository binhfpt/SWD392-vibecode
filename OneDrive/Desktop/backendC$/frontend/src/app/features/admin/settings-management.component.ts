import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="p-6">
      <h2 class="text-2xl font-bold mb-6">System Settings</h2>
      <div class="grid grid-cols-1 gap-6 max-w-4xl">
        <div *ngFor="let s of settings()" class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div class="flex justify-between items-start mb-4">
            <div>
              <span class="text-xs font-bold text-indigo-500 uppercase tracking-wider">{{s.group || 'General'}}</span>
              <h3 class="text-lg font-bold text-gray-800 mt-1">{{s.key}}</h3>
              <p class="text-sm text-gray-500">{{s.description}}</p>
            </div>
          </div>
          <div class="flex space-x-4 items-end">
            <div class="flex-grow">
              <label class="block text-xs font-medium text-gray-400 mb-1">VALUE</label>
              <input [(ngModel)]="s.value" type="text" 
                     class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all">
            </div>
            <button (click)="saveSetting(s)" 
                    class="px-6 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-all shadow-sm">
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class SettingsManagementComponent implements OnInit {
  settings = signal<any[]>([]);
  constructor(private http: HttpClient) {}
  ngOnInit() {
    this.http.get<any[]>('http://localhost:5200/api/Settings').subscribe(data => this.settings.set(data));
  }
  saveSetting(s: any) {
    this.http.put(`http://localhost:5200/api/Settings/${s.id}`, { id: s.id, value: s.value }).subscribe({
      next: () => alert(`Setting '${s.key}' updated successfully!`),
      error: () => alert('Update failed.')
    });
  }
}
