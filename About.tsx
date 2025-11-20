import React, { useState, useMemo, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { SearchBar } from './components/SearchBar';
import { ProductList } from './components/ProductList';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { AdminDashboard } from './components/AdminDashboard';
import { fetchProducts, checkAdminStatus } from './utils/productData';
import { Product } from './types/product';

type ViewState = 'home' | 'about' | 'contact' | 'admin';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      const [productsData, adminStatus] = await Promise.all([
        fetchProducts(),
        checkAdminStatus()
      ]);
      setProducts(productsData);
      setIsAdmin(adminStatus);
      setLoading(false);
    };
    init();
  }, [currentView]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return products;
    
    return products.filter(product => 
      product.name.toLowerCase().includes(query) || 
      product.description.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );
  }, [searchQuery, products]);

  const renderContent = () => {
    switch (currentView) {
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'admin':
        return isAdmin ? <AdminDashboard /> : (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <p>Access Denied</p>
            <button 
              onClick={() => setCurrentView('home')}
              className="mt-4 text-blue-600 hover:underline"
            >
              Return Home
            </button>
          </div>
        );
      case 'home':
      default:
        return (
          <div className="max-w-mobile-lg mx-auto px-4 py-6">
            <div className="mb-2">
              <h1 className="text-2xl font-bold text-gray-900 mb-1">Featured Products</h1>
              <p className="text-gray-500 text-sm mb-6">Hand-picked deals from Amazon & eBay</p>
            </div>
            
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            
            {loading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : (
              <ProductList products={filteredProducts} />
            )}
            
            <div className="mt-8 text-center text-xs text-gray-400 pb-6">
              <p>As an Amazon Associate and eBay Partner, we earn from qualifying purchases.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="w-full h-dvh bg-gray-50">
      <main className="w-full h-full relative flex flex-col">
        <Navbar onNavigate={setCurrentView} currentView={currentView} isAdmin={isAdmin} />
        
        <div 
          className="flex-1 overflow-y-auto w-full"
          style={{
            paddingBottom: "env(safe-area-inset-bottom)",
            paddingLeft: "env(safe-area-inset-left)",
            paddingRight: "env(safe-area-inset-right)",
          }}
        >
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;
