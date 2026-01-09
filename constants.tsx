
import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Artisan Ceramic Vase',
    price: 68.00,
    originalPrice: 85.00,
    onSale: true,
    description: 'Hand-thrown stoneware vase with a matte cream glaze. Perfect for dried botanicals and minimalist arrangements.',
    category: 'Home Decor',
    image: 'https://images.unsplash.com/photo-1612152605347-f93296cb657d?auto=format&fit=crop&q=80&w=800',
    stock: 12,
    rating: 4.8,
    featured: true
  },
  {
    id: '2',
    name: 'Organic Cotton Throw',
    price: 120.00,
    description: 'Ultra-soft, heavyweight throw blanket made from 100% GOTS certified organic cotton in a waffle weave.',
    category: 'Textiles',
    image: 'https://images.unsplash.com/photo-1512418490979-92798ccc13b0?auto=format&fit=crop&q=80&w=800',
    stock: 25,
    rating: 4.9,
    featured: true
  },
  {
    id: '3',
    name: 'Teak Serving Board',
    price: 35.00,
    originalPrice: 45.00,
    onSale: true,
    description: 'Naturally durable teak wood serving board, hand-finished with food-safe oils and a natural live edge.',
    category: 'Kitchen',
    image: 'https://images.unsplash.com/photo-1594385208974-2e75f9d8a513?auto=format&fit=crop&q=80&w=800',
    stock: 18,
    rating: 4.7
  },
  {
    id: '4',
    name: 'Amber Glass Candle',
    price: 32.00,
    description: 'Soy wax candle with notes of sandalwood and moss, housed in a reusable hand-blown amber glass jar.',
    category: 'Fragrance',
    image: 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&q=80&w=800',
    stock: 40,
    rating: 4.5,
    featured: true
  },
  {
    id: '5',
    name: 'Linen Napkin Set',
    price: 22.00,
    originalPrice: 28.00,
    onSale: true,
    description: 'Set of four stonewashed linen napkins in a beautiful muted terracotta hue, featuring frayed edge detail.',
    category: 'Kitchen',
    image: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&q=80&w=800',
    stock: 50,
    rating: 4.6
  },
  {
    id: '6',
    name: 'Brass Desktop Lamp',
    price: 195.00,
    description: 'Architectural desk lamp with a brushed brass finish and adjustable arm, inspired by mid-century design.',
    category: 'Home Decor',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed657adbbd?auto=format&fit=crop&q=80&w=800',
    stock: 8,
    rating: 4.9
  },
  {
    id: '7',
    name: 'Woven Wall Hanging',
    price: 75.00,
    description: 'Textured macrame wall hanging made from recycled cotton cord and organic driftwood from coastal Oregon.',
    category: 'Home Decor',
    image: 'https://images.unsplash.com/photo-1520699697851-3dc68aa3a474?auto=format&fit=crop&q=80&w=800',
    stock: 5,
    rating: 4.8
  },
  {
    id: '8',
    name: 'Matcha Bowl Set',
    price: 52.00,
    originalPrice: 64.00,
    onSale: true,
    description: 'Complete ceremony set including a hand-crafted speckled ceramic bowl, bamboo whisk, and scoop.',
    category: 'Kitchen',
    image: 'https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?auto=format&fit=crop&q=80&w=800',
    stock: 15,
    rating: 4.9,
    featured: true
  }
];

export const CATEGORIES = ['All', 'Home Decor', 'Textiles', 'Kitchen', 'Fragrance'];
