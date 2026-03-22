export interface Address {
  id: number;
  userId: number;
  addressLine: string;
  city: string;
  state?: string;
  country: string;
  postalCode?: string;
  isDefault: boolean;
}

export interface AddressCreate {
  addressLine: string;
  city: string;
  state?: string;
  country: string;
  postalCode?: string;
  isDefault: boolean;
}

export interface WishlistItem {
  id: number;
  productId: number;
  productName: string;
  productPrice: number;
}
