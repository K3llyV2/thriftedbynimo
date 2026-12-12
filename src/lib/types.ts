export interface CartLine {
  key: string;
  productId: string;
  size: string;
  qty: number;
}

export interface ShopActions {
  addToCart: (productId: string, size: string, qty?: number, openBag?: boolean) => void;
  toggleWish: (id: string) => void;
  wishlist: string[];
  openQuick: (productId: string) => void;
}
