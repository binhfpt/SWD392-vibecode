import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

interface Product {
  id: number;
  name: string;
  basePrice: number;
  description: string;
  categoryId: number;
  brandId: number;
  categoryName?: string;
  brandName?: string;
  isActive: boolean;
  variants: any[];
  images: any[];
}

@Component({
  selector: 'app-product-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      <div class="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
        <h2 class="text-xl font-bold text-gray-800">Advanced Product Inventory</h2>
        <button (click)="openCreateModal()" class="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all font-semibold shadow-md">
          + Add New Product
        </button>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead class="bg-gray-50 text-gray-600 text-xs uppercase font-semibold">
            <tr>
              <th class="px-6 py-3 border-b">ID</th>
              <th class="px-6 py-3 border-b">Product Name</th>
              <th class="px-6 py-3 border-b">Variants</th>
              <th class="px-6 py-3 border-b">Price Range</th>
              <th class="px-6 py-3 border-b">Status</th>
              <th class="px-6 py-3 border-b text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="text-sm text-gray-600 divide-y divide-gray-200">
            <tr *ngFor="let product of products()" class="hover:bg-gray-50 transition-colors">
              <td class="px-6 py-4 text-gray-400">#{{ product.id }}</td>
              <td class="px-6 py-4">
                <div class="font-bold text-gray-900 border-b border-transparent hover:border-indigo-400 cursor-pointer inline-block" (click)="editProduct(product)">
                  {{ product.name }}
                </div>
                <div class="text-xs text-gray-400 mt-0.5">{{ product.categoryName }} | {{ product.brandName }}</div>
              </td>
              <td class="px-6 py-4">
                <span class="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs font-bold">
                  {{ product.variants?.length || 0 }} Items
                </span>
              </td>
              <td class="px-6 py-4 font-bold text-emerald-600">
                \${{ product.basePrice | number:'1.2-2' }}
              </td>
              <td class="px-6 py-4">
                <span [class]="product.isActive ? 'text-green-600' : 'text-rose-600'" class="flex items-center gap-1 font-semibold">
                  <span class="h-2 w-2 rounded-full" [class]="product.isActive ? 'bg-green-500' : 'bg-rose-500'"></span>
                  {{ product.isActive ? 'Active' : 'Inactive' }}
                </span>
              </td>
              <td class="px-6 py-4 text-right flex justify-end gap-2">
                <button (click)="editProduct(product)" class="p-2 hover:bg-indigo-50 text-indigo-600 rounded-lg transition-colors">✏️</button>
                <button (click)="deleteProduct(product.id)" class="p-2 hover:bg-rose-50 text-rose-600 rounded-lg transition-colors">🗑️</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- ADVANCED PRODUCT MODAL -->
    <div *ngIf="showModal()" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full flex flex-col max-h-[90vh]">
        <!-- Modal Header -->
        <div class="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-gray-50 rounded-t-2xl">
          <h3 class="text-2xl font-black text-slate-800">{{ isEdit() ? 'Edit Product' : 'Create Complete Product' }}</h3>
          <button (click)="showModal.set(false)" class="text-gray-400 hover:text-gray-600 text-2xl font-bold">×</button>
        </div>

        <!-- Modal Tabs -->
        <div class="flex border-b border-gray-100 bg-white">
          <button *ngFor="let tab of tabs" (click)="activeTab = tab"
            [class.border-indigo-500]="activeTab === tab"
            [class.text-indigo-600]="activeTab === tab"
            [class.font-black]="activeTab === tab"
            class="px-8 py-4 border-b-2 border-transparent text-sm font-semibold text-gray-500 hover:text-indigo-500 transition-all uppercase tracking-widest">
            {{ tab }}
          </button>
        </div>

        <!-- Modal Body -->
        <div class="flex-1 overflow-y-auto p-8 custom-scrollbar">
          
          <!-- Tab: General -->
          <div *ngIf="activeTab === 'General'" class="space-y-6">
            <div class="grid grid-cols-2 gap-6">
              <div class="col-span-2">
                <label class="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Product Name</label>
                <input [(ngModel)]="currentProduct.name" type="text" class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-bold">
              </div>
              <div>
                <label class="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Category ID</label>
                <input [(ngModel)]="currentProduct.categoryId" type="number" class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none">
              </div>
              <div>
                <label class="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Brand ID</label>
                <input [(ngModel)]="currentProduct.brandId" type="number" class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none">
              </div>
              <div>
                <label class="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Base Price ($)</label>
                <input [(ngModel)]="currentProduct.basePrice" type="number" class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-mono font-bold text-emerald-600">
              </div>
              <div class="flex items-center gap-2 pt-8">
                <input [(ngModel)]="currentProduct.isActive" type="checkbox" class="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500">
                <label class="text-sm font-bold text-slate-700">Display this product in store</label>
              </div>
            </div>
            <div>
              <label class="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Description</label>
              <textarea [(ngModel)]="currentProduct.description" rows="4" class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"></textarea>
            </div>
          </div>

          <!-- Tab: Variants -->
          <div *ngIf="activeTab === 'Variants'" class="space-y-4">
            <div class="flex justify-between items-center mb-4">
              <p class="text-sm text-gray-500 italic">Add different colors, sizes, and pricing for this product.</p>
              <button (click)="addVariant()" class="text-xs font-black bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-lg hover:bg-indigo-100 transition-colors uppercase">+ Add Variant</button>
            </div>
            <div class="overflow-hidden border border-gray-100 rounded-xl">
              <table class="w-full text-left text-sm">
                <thead class="bg-gray-50 text-gray-500 font-bold uppercase text-[10px] tracking-widest">
                  <tr>
                    <th class="px-4 py-3">SKU</th>
                    <th class="px-4 py-3">Color</th>
                    <th class="px-4 py-3">Size</th>
                    <th class="px-4 py-3">Price</th>
                    <th class="px-4 py-3 text-right"></th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100">
                  <tr *ngFor="let v of currentProduct.variants; let i = index">
                    <td class="px-2 py-2"><input [(ngModel)]="v.sku" placeholder="SKU-..." class="w-full bg-transparent border-b border-transparent focus:border-indigo-400 outline-none px-2 py-1 font-mono text-xs"></td>
                    <td class="px-2 py-2"><input [(ngModel)]="v.color" placeholder="Red, Blue..." class="w-full bg-transparent border-b border-transparent focus:border-indigo-400 outline-none px-2 py-1"></td>
                    <td class="px-2 py-2"><input [(ngModel)]="v.size" placeholder="S, M, L..." class="w-full bg-transparent border-b border-transparent focus:border-indigo-400 outline-none px-2 py-1"></td>
                    <td class="px-2 py-2"><input [(ngModel)]="v.price" type="number" class="w-full bg-transparent border-b border-transparent focus:border-indigo-400 outline-none px-2 py-1 font-bold text-emerald-600"></td>
                    <td class="px-2 py-2 text-right"><button (click)="removeVariant(i)" class="text-rose-400 hover:text-rose-600 font-bold p-1">×</button></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Tab: Images -->
          <div *ngIf="activeTab === 'Images'" class="space-y-6">
            <div class="flex justify-between items-center">
              <p class="text-sm text-gray-500">Paste external image URLs for your product gallery.</p>
              <button (click)="addImage()" class="text-xs font-black bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-lg hover:bg-indigo-100 transition-colors uppercase">+ Add Image URL</button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div *ngFor="let img of currentProduct.images; let i = index" class="p-4 bg-gray-50 border border-gray-200 rounded-2xl relative group">
                <div class="flex items-center gap-3">
                  <div class="h-16 w-16 bg-white rounded-lg border border-gray-200 overflow-hidden flex-shrink-0 shadow-inner">
                    <img *ngIf="img.imageUrl" [src]="img.imageUrl" class="h-full w-full object-cover">
                    <div *ngIf="!img.imageUrl" class="h-full w-full flex items-center justify-center text-gray-200">📷</div>
                  </div>
                  <div class="flex-1">
                    <input [(ngModel)]="img.imageUrl" placeholder="HTTPS://..." class="w-full bg-transparent border-b border-indigo-100 focus:border-indigo-500 outline-none py-1 text-xs">
                    <div class="mt-2 flex items-center gap-2">
                      <input type="checkbox" [(ngModel)]="img.isPrimary" (change)="setPrimaryImage(i)" class="h-3 w-3 rounded text-indigo-600">
                      <label class="text-[10px] font-bold uppercase text-slate-500">Primary Image</label>
                    </div>
                  </div>
                </div>
                <button (click)="removeImage(i)" class="absolute -top-2 -right-2 h-6 w-6 bg-rose-500 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">×</button>
              </div>
            </div>
          </div>

        </div>

        <!-- Modal Footer -->
        <div class="px-8 py-6 border-t border-gray-100 flex justify-end gap-3 bg-gray-50 rounded-b-2xl">
          <button (click)="showModal.set(false)" class="px-8 py-3 text-slate-600 font-bold hover:bg-gray-200 rounded-xl transition-all">Discard</button>
          <button (click)="saveProduct()" class="px-10 py-3 bg-indigo-600 text-white font-black rounded-xl hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all hover:-translate-y-0.5 active:translate-y-0">
             {{ isEdit() ? 'Update Product Details' : 'Initialize Product' }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .custom-scrollbar::-webkit-scrollbar { width: 6px; }
    .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
    .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
    .custom-scrollbar::-webkit-scrollbar-thumb :hover { background: #cbd5e1; }
  `]
})
export class ProductManagementComponent implements OnInit {
  private http = inject(HttpClient);
  products = signal<Product[]>([]);
  showModal = signal(false);
  isEdit = signal(false);
  activeTab = 'General';
  tabs = ['General', 'Variants', 'Images'];
  currentProduct: any = {};

  ngOnInit() { this.loadProducts(); }

  loadProducts() {
    this.http.get<Product[]>('http://localhost:5200/api/Product').subscribe({
      next: (data) => this.products.set(data),
      error: (err) => console.error(err)
    });
  }

  openCreateModal() {
    this.isEdit.set(false);
    this.activeTab = 'General';
    this.currentProduct = { 
        name: '', basePrice: 0, categoryId: 1, brandId: 1, isActive: true, description: '',
        variants: [{ sku: '', color: '', size: '', price: 0 }],
        images: [{ imageUrl: '', isPrimary: true }]
    };
    this.showModal.set(true);
  }

  editProduct(product: Product) {
    this.isEdit.set(true);
    this.activeTab = 'General';
    // Fetch full product details including variants/images for editing
    this.http.get<Product>(`http://localhost:5200/api/Product/${product.id}`).subscribe({
      next: (fullProduct) => {
          this.currentProduct = { ...fullProduct };
          this.showModal.set(true);
      }
    });
  }

  addVariant() { this.currentProduct.variants.push({ sku: '', color: '', size: '', price: this.currentProduct.basePrice }); }
  removeVariant(index: number) { this.currentProduct.variants.splice(index, 1); }
  
  addImage() { this.currentProduct.images.push({ imageUrl: '', isPrimary: false }); }
  removeImage(index: number) { this.currentProduct.images.splice(index, 1); }
  setPrimaryImage(index: number) {
      this.currentProduct.images.forEach((img: any, i: number) => img.isPrimary = (i === index));
  }

  saveProduct() {
     const url = 'http://localhost:5200/api/Product';
     // Ensure IDs are present for update
     const payload = { ...this.currentProduct };
     const obs = this.isEdit() 
        ? this.http.put(`${url}/${this.currentProduct.id}`, payload)
        : this.http.post(url, payload);

     obs.subscribe({
       next: () => {
         this.loadProducts();
         this.showModal.set(false);
         alert('Success!');
       },
       error: (err) => alert('Error: ' + (err.error?.message || err.message))
     });
  }

  deleteProduct(id: number) {
    if (confirm('Permanently remove this product and all associated data?')) {
      this.http.delete(`http://localhost:5200/api/Product/${id}`).subscribe({
        next: () => this.loadProducts(),
        error: (err) => alert('Delete failed: ' + err.message)
      });
    }
  }
}
