export interface User {
  id: number;
  name: string;
  email: string;
  password?: string;
  role: 'admin' | 'pembeli';
  phone?: string;
  address?: string;
  created_at?: string;
}

export interface Category {
  id: number;
  name: string;
  created_at?: string;
  updated_at?: string;
}

export interface Menu {
  id: number;
  category_id: number;
  category?: Category;
  name: string;
  description: string;
  price: number;
  photo: string;
  status: 'tersedia' | 'habis';
  rating?: number;
  sales_count?: number;
  created_at?: string;
}

export interface CartItem {
  id: number;
  cart_id: number;
  menu_id: number;
  menu?: Menu;
  qty: number;
  price: number;
  subtotal: number;
}

export interface Cart {
  id: number;
  user_id: number;
  items: CartItem[];
  total: number;
}

export type OrderStatus = 'Menunggu Pembayaran' | 'Menunggu Verifikasi' | 'Diproses' | 'Sedang Dikirim' | 'Selesai' | 'Dibatalkan';

export interface OrderDetail {
  id: number;
  order_id: number;
  menu_id: number;
  menu?: Menu;
  qty: number;
  price: number;
  subtotal: number;
}

export interface Payment {
  id: number;
  order_id: number;
  payment_method: string;
  proof_image?: string;
  status: 'pending' | 'verified' | 'rejected';
  paid_at?: string;
}

export interface Order {
  id: number;
  invoice: string;
  user_id: number;
  user?: User;
  delivery_date: string;
  delivery_time: string;
  address: string;
  phone: string;
  note?: string;
  total: number;
  status: OrderStatus;
  order_details?: OrderDetail[];
  payment?: Payment;
  created_at: string;
}
