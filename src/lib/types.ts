export interface Order {
  id: string;
  created_at: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  shipping_address: string;
  city: string;
  state: string;
  zip_code: string;
  country: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered";
  notes: string;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  color?: string;
  connector?: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  brand: string;
  category: string;
  price: number;
  originalPrice?: number;
  salePrice?: number;
  discount?: number;
  images: string[];
  colors: { name: string; image: string; available: boolean; key: string }[];
  features: { title: string; desc: string }[];
  specifications: { label: string; value: string }[];
  rating: number;
  reviewCount: number;
  stockCount: number;
  slug: string;
}