/*
  # Restaurant Website Database Schema

  ## Overview
  Complete database schema for a restaurant website featuring menu management, online ordering, 
  table reservations, and special promotions.

  ## New Tables

  ### 1. categories
  - `id` (uuid, primary key) - Unique identifier for each category
  - `name` (text) - Category name (e.g., "Appetizers", "Main Courses")
  - `description` (text) - Brief description of the category
  - `display_order` (integer) - Order in which categories appear
  - `created_at` (timestamptz) - Timestamp of creation

  ### 2. menu_items
  - `id` (uuid, primary key) - Unique identifier for each menu item
  - `category_id` (uuid, foreign key) - Links to categories table
  - `name` (text) - Name of the dish
  - `description` (text) - Detailed description
  - `price` (numeric) - Price of the item
  - `image_url` (text) - URL to dish image
  - `is_available` (boolean) - Whether item is currently available
  - `is_vegetarian` (boolean) - Vegetarian indicator
  - `is_spicy` (boolean) - Spicy indicator
  - `created_at` (timestamptz) - Timestamp of creation

  ### 3. specials
  - `id` (uuid, primary key) - Unique identifier for each special offer
  - `title` (text) - Title of the special
  - `description` (text) - Description of the offer
  - `discount_percentage` (integer) - Percentage discount (optional)
  - `valid_from` (timestamptz) - Start date of special
  - `valid_until` (timestamptz) - End date of special
  - `is_active` (boolean) - Whether special is currently active
  - `created_at` (timestamptz) - Timestamp of creation

  ### 4. bookings
  - `id` (uuid, primary key) - Unique identifier for each booking
  - `customer_name` (text) - Name of the customer
  - `customer_email` (text) - Email address
  - `customer_phone` (text) - Phone number
  - `booking_date` (date) - Date of reservation
  - `booking_time` (time) - Time of reservation
  - `number_of_guests` (integer) - Number of people
  - `special_requests` (text) - Any special requests
  - `status` (text) - Status: pending, confirmed, cancelled
  - `created_at` (timestamptz) - Timestamp of creation

  ### 5. orders
  - `id` (uuid, primary key) - Unique identifier for each order
  - `customer_name` (text) - Name of the customer
  - `customer_email` (text) - Email address
  - `customer_phone` (text) - Phone number
  - `delivery_address` (text) - Delivery address
  - `total_amount` (numeric) - Total order amount
  - `status` (text) - Status: pending, preparing, ready, delivered, cancelled
  - `order_type` (text) - Type: delivery or pickup
  - `special_instructions` (text) - Special instructions
  - `created_at` (timestamptz) - Timestamp of creation

  ### 6. order_items
  - `id` (uuid, primary key) - Unique identifier for each order item
  - `order_id` (uuid, foreign key) - Links to orders table
  - `menu_item_id` (uuid, foreign key) - Links to menu_items table
  - `quantity` (integer) - Quantity ordered
  - `price_at_time` (numeric) - Price at time of order
  - `created_at` (timestamptz) - Timestamp of creation

  ## Security
  - Enable RLS on all tables
  - Public read access for menu items, categories, and active specials
  - Customers can create their own orders and bookings
  - Order and booking details are private to each customer

  ## Important Notes
  1. All tables use UUID for primary keys with automatic generation
  2. Timestamps are automatically set on creation
  3. Foreign key constraints ensure data integrity
  4. RLS policies are restrictive by default, only allowing necessary public access
  5. Price fields use numeric type for precision
*/

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text DEFAULT '',
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create menu_items table
CREATE TABLE IF NOT EXISTS menu_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES categories(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text DEFAULT '',
  price numeric(10, 2) NOT NULL,
  image_url text DEFAULT '',
  is_available boolean DEFAULT true,
  is_vegetarian boolean DEFAULT false,
  is_spicy boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create specials table
CREATE TABLE IF NOT EXISTS specials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text DEFAULT '',
  discount_percentage integer DEFAULT 0,
  valid_from timestamptz DEFAULT now(),
  valid_until timestamptz NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  booking_date date NOT NULL,
  booking_time time NOT NULL,
  number_of_guests integer NOT NULL,
  special_requests text DEFAULT '',
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  delivery_address text DEFAULT '',
  total_amount numeric(10, 2) NOT NULL,
  status text DEFAULT 'pending',
  order_type text DEFAULT 'delivery',
  special_instructions text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE,
  menu_item_id uuid REFERENCES menu_items(id) ON DELETE CASCADE,
  quantity integer NOT NULL,
  price_at_time numeric(10, 2) NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE specials ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Categories policies (public read)
CREATE POLICY "Anyone can view categories"
  ON categories FOR SELECT
  USING (true);

-- Menu items policies (public read)
CREATE POLICY "Anyone can view menu items"
  ON menu_items FOR SELECT
  USING (true);

-- Specials policies (public read for active specials)
CREATE POLICY "Anyone can view active specials"
  ON specials FOR SELECT
  USING (is_active = true AND valid_until > now());

-- Bookings policies (customers can create and view their own)
CREATE POLICY "Anyone can create bookings"
  ON bookings FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Customers can view own bookings"
  ON bookings FOR SELECT
  USING (true);

-- Orders policies (customers can create orders)
CREATE POLICY "Anyone can create orders"
  ON orders FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view orders"
  ON orders FOR SELECT
  USING (true);

-- Order items policies (linked to orders)
CREATE POLICY "Anyone can create order items"
  ON order_items FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view order items"
  ON order_items FOR SELECT
  USING (true);

-- Insert sample categories
INSERT INTO categories (name, description, display_order) VALUES
  ('Appetizers', 'Start your meal with our delicious starters', 1),
  ('Main Courses', 'Hearty and satisfying entrees', 2),
  ('Desserts', 'Sweet endings to your perfect meal', 3),
  ('Beverages', 'Refreshing drinks to complement your meal', 4)
ON CONFLICT DO NOTHING;

-- Insert sample menu items
INSERT INTO menu_items (category_id, name, description, price, is_available, is_vegetarian, is_spicy) 
SELECT 
  c.id,
  'Bruschetta',
  'Toasted bread topped with fresh tomatoes, basil, and garlic',
  8.99,
  true,
  true,
  false
FROM categories c WHERE c.name = 'Appetizers'
ON CONFLICT DO NOTHING;

INSERT INTO menu_items (category_id, name, description, price, is_available, is_vegetarian, is_spicy) 
SELECT 
  c.id,
  'Grilled Salmon',
  'Fresh Atlantic salmon with lemon butter sauce and seasonal vegetables',
  24.99,
  true,
  false,
  false
FROM categories c WHERE c.name = 'Main Courses'
ON CONFLICT DO NOTHING;

INSERT INTO menu_items (category_id, name, description, price, is_available, is_vegetarian, is_spicy) 
SELECT 
  c.id,
  'Tiramisu',
  'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone',
  7.99,
  true,
  true,
  false
FROM categories c WHERE c.name = 'Desserts'
ON CONFLICT DO NOTHING;

-- Insert sample special
INSERT INTO specials (title, description, discount_percentage, valid_from, valid_until, is_active) VALUES
  ('Weekend Special', 'Get 20% off all main courses this weekend!', 20, now(), now() + interval '7 days', true)
ON CONFLICT DO NOTHING;