import { Product, ClickStats } from '../types/product';

const STORAGE_KEY = 'affiliate_click_stats';

export const fetchProducts = async (): Promise<Product[]> => {
  try {
    const response = await fetch('https://backend.youware.com/api/products');
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }
    const data = await response.json();
    
    return data.map((item: any) => ({
      id: item.id.toString(),
      name: item.name,
      description: item.description,
      price: item.price,
      currency: item.currency,
      imageUrl: item.image_url,
      affiliateLink: item.affiliate_link,
      platform: item.platform,
      category: item.category
    }));
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

export const addProduct = async (product: Omit<Product, 'id'>): Promise<boolean> => {
  try {
    const response = await fetch('https://backend.youware.com/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: product.name,
        description: product.description,
        price: product.price,
        currency: product.currency,
        image_url: product.imageUrl,
        affiliate_link: product.affiliateLink,
        platform: product.platform,
        category: product.category
      }),
    });
    return response.ok;
  } catch (error) {
    console.error('Error adding product:', error);
    return false;
  }
};

export const deleteProduct = async (id: string): Promise<boolean> => {
  try {
    const response = await fetch(`https://backend.youware.com/api/products/${id}`, {
      method: 'DELETE',
    });
    return response.ok;
  } catch (error) {
    console.error('Error deleting product:', error);
    return false;
  }
};

export const checkAdminStatus = async (): Promise<boolean> => {
  try {
    const response = await fetch('https://backend.youware.com/api/admin/check');
    if (!response.ok) return false;
    const data = await response.json();
    return data.isAdmin === true;
  } catch (error) {
    console.error('Error checking admin status:', error);
    return false;
  }
};

export const getClickStats = (): ClickStats => {
  try {
    const stats = localStorage.getItem(STORAGE_KEY);
    return stats ? JSON.parse(stats) : {};
  } catch (error) {
    console.error('Error reading click stats:', error);
    return {};
  }
};

export const trackClick = (productId: string): void => {
  try {
    const stats = getClickStats();
    stats[productId] = (stats[productId] || 0) + 1;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
    console.log(`Tracked click for product ${productId}. Total clicks: ${stats[productId]}`);
  } catch (error) {
    console.error('Error tracking click:', error);
  }
};
