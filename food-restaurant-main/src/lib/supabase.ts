import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Category {
  id: string;
  name: string;
  description: string;
  display_order: number;
  created_at: string;
}

export interface MenuItem {
  id: string;
  category_id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  is_available: boolean;
  is_vegetarian: boolean;
  is_spicy: boolean;
  created_at: string;
}

export interface Special {
  id: string;
  title: string;
  description: string;
  discount_percentage: number;
  valid_from: string;
  valid_until: string;
  is_active: boolean;
  created_at: string;
}

export interface Booking {
  id?: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  booking_date: string;
  booking_time: string;
  number_of_guests: number;
  special_requests?: string;
  status?: string;
}

export interface Order {
  id?: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  delivery_address?: string;
  total_amount: number;
  status?: string;
  order_type: 'delivery' | 'pickup';
  special_instructions?: string;
}

export interface OrderItem {
  order_id: string;
  menu_item_id: string;
  quantity: number;
  price_at_time: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
}
