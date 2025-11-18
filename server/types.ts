export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  isOutOfStock?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface GroupCartItem extends Product {
  quantity: number;
  memberName: string;
  memberPhone: string;
}

export interface Order {
    id: string;
    mode: 'personal' | 'group';
    items: (CartItem | GroupCartItem)[];
    total: number;
    createdAt: string;
}

export interface RestockNotification {
    id: string;
    productId: number;
    productName: string;
    email: string;
    createdAt: string;
}
