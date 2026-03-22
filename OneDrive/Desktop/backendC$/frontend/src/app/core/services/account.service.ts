import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Address, AddressCreate, WishlistItem } from '../models/account.model';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private apiUrl = 'http://localhost:5200/api/Account';

  constructor(private http: HttpClient) {}

  // Address
  getAddresses(): Observable<Address[]> {
    return this.http.get<Address[]>(`${this.apiUrl}/addresses`);
  }

  addAddress(address: AddressCreate): Observable<Address> {
    return this.http.post<Address>(`${this.apiUrl}/addresses`, address);
  }

  deleteAddress(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/addresses/${id}`);
  }

  setDefaultAddress(id: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/addresses/${id}/default`, {});
  }

  // Wishlist
  getWishlist(): Observable<WishlistItem[]> {
    return this.http.get<WishlistItem[]>(`${this.apiUrl}/wishlist`);
  }

  toggleWishlist(productId: number): Observable<{ productId: number, isAdded: boolean }> {
    return this.http.post<{ productId: number, isAdded: boolean }>(`${this.apiUrl}/wishlist/toggle`, { productId });
  }
}
