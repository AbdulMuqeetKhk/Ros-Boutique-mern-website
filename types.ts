
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  onSale?: boolean;
  description: string;
  category: string;
  image: string;
  stock: number;
  rating: number;
  featured?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'customer';
  createdAt: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  shippingAddress: {
    address: string;
    city: string;
    zipCode: string;
  };
}

export enum AppRoute {
  Home = '/',
  Shop = '/shop',
  Product = '/product/:id',
  Cart = '/cart',
  Checkout = '/checkout',
  Login = '/login',
  Register = '/register',
  Profile = '/profile',
  About = '/about',
  Admin = '/admin',
  AdminProducts = '/admin/products',
  AdminOrders = '/admin/orders',
  AdminUsers = '/admin/users'
}
