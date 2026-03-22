import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AccountService } from '@core/services/account.service';
import { Address, AddressCreate } from '@core/models/account.model';

@Component({
  selector: 'app-addresses',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './addresses.component.html'
})
export class AddressesComponent implements OnInit {
  addresses: Address[] = [];
  isLoading = true;
  showAddForm = false;

  newAddress: AddressCreate = {
    addressLine: '',
    city: '',
    state: '',
    country: 'Vietnam',
    postalCode: '',
    isDefault: false
  };

  constructor(private accountService: AccountService) {}

  ngOnInit(): void {
    this.loadAddresses();
  }

  loadAddresses(): void {
    this.accountService.getAddresses().subscribe({
      next: (data) => {
        this.addresses = data;
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

  onSubmit(): void {
    this.accountService.addAddress(this.newAddress).subscribe({
      next: () => {
        this.loadAddresses();
        this.showAddForm = false;
        this.resetForm();
      }
    });
  }

  deleteAddress(id: number): void {
    if (confirm('Are you sure you want to delete this address?')) {
      this.accountService.deleteAddress(id).subscribe({
        next: () => this.loadAddresses()
      });
    }
  }

  setDefault(id: number): void {
    this.accountService.setDefaultAddress(id).subscribe({
      next: () => this.loadAddresses()
    });
  }

  resetForm(): void {
    this.newAddress = {
      addressLine: '',
      city: '',
      state: '',
      country: 'Vietnam',
      postalCode: '',
      isDefault: false
    };
  }
}
