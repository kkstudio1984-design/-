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
}