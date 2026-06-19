export interface CartProduct {
  id: string;
  name: string;
  slug: string;
  price: number;
  images: { url: string; alt: string | null }[];
}

export interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  variant: string | null;
  product: CartProduct;
}

export interface Cart {
  id: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

export interface AddToCartInput {
  productId: string;
  quantity: number;
  variant?: string;
}

export interface UpdateCartItemInput {
  itemId: string;
  quantity: number;
}
