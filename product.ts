export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  imageUrl: string;
  affiliateLink: string;
  platform: 'Amazon' | 'eBay';
  category: string;
}

export interface ClickStats {
  [productId: string]: number;
}
