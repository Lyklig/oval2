export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Phone' | 'Audio' | 'Wearables' | 'Accessories' | 'Clothing' | 'Leather' | 'Dresses' | 'Jewelry';
  description: string;
  features: string[];
  image: string;
  color: 'White' | 'Black';
}

export interface CartItem extends Product {
  quantity: number;
}
