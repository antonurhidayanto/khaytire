import { type Product, type Variant } from "../data/products";

export interface ShippingDetails {
  fullName: string;
  phoneNumber: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
}

export interface CourierOption {
  id: string;
  name: string;
  service: string;
  price: number;
  estimatedDays: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  provider: string;
  icon?: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  variantId: string;
  variantName: string;
  price: number;
  quantity: number;
  image: string;
}

/**
 * Interface for the Order object that will be sent to the Java Backend (Spring Boot).
 * Your Java Controller should have a matching DTO and use @RequestBody.
 */
export interface OrderRequest {
  customerDetails: ShippingDetails;
  items: OrderItem[];
  courier: {
    id: string;
    name: string;
    price: number;
  };
  paymentMethod: {
    id: string;
    name: string;
  };
  subtotal: number;
  shippingCost: number;
  totalAmount: number;
  orderDate: string;
  status: "PENDING" | "PAID" | "SHIPPED" | "COMPLETED" | "CANCELLED";
}
