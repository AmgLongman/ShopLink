import React from 'react';
import { ExternalLink, ShoppingCart } from 'lucide-react';
import { Product } from '../types/product';
import { trackClick } from '../utils/productData';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const handleBuyClick = () => {
    trackClick(product.id);
    window.open(product.affiliateLink, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 flex flex-col h-full">
      <div className="relative pt-[100%] bg-gray-50">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="absolute top-0 left-0 w-full h-full object-cover"
          loading="lazy"
        />
        <span className={`absolute top-2 right-2 px-2 py-1 text-xs font-medium rounded-full ${
          product.platform === 'Amazon' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'
        }`}>
          {product.platform}
        </span>
      </div>
      
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex-1">
          <p className="text-xs text-gray-500 mb-1">{product.category}</p>
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 mb-2">
            {product.name}
          </h3>
          <p className="text-xs text-gray-600 line-clamp-2 mb-3">
            {product.description}
          </p>
        </div>
        
        <div className="mt-auto pt-3 border-t border-gray-50 flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">
            {product.currency === 'USD' ? '$' : ''}{product.price.toFixed(2)}
          </span>
          
          <button
            onClick={handleBuyClick}
            className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors min-h-[44px]"
          >
            <span>Buy Now</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
