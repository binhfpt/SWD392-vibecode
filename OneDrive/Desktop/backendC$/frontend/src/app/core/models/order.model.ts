export interface OrderDetail {
  id: number;
  variantId: number;
  productName?: string;
  variantName?: string;
  imageUrl?: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: number;
  userId: number;
  addressId: number;
  orderDate: string;
  totalAmount: number;
  status: string;
  paymentStatus: string;
  shippingFee: number;
  orderDetails: OrderDetail[];
}
