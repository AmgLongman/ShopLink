import React, { useState } from 'react';
import { ShoppingBag, Menu, X, Home, Info, Mail, Settings } from 'lucide-react';
import { hapticFeedback } from '../utils/mobileFeatures';

interface NavbarProps {
  onNavigate: (view: 'home' | 'about' | 'contact' | 'admin') => void;
  currentView: 'home' | 'about' | 'contact' | 'admin';
  isAdmin: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView, isAdmin }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    hapticFeedback('medium');
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNav = (view: 'home' | 'about' | 'contact' | 'admin') => {
    hapticFeedback('light');
    onNavigate(view);
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 safe-top">
      <div className="max-w-mobile-lg mx-auto px-4 h-16 flex items-center justify-between relative">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => handleNav('home')}
        >
          <ShoppingBag className="w-6 h-6 text-blue-600" />
          <span className="text-xl font-bold text-gray-900">ShopLink</span>
        </div>
        
        <button 
          onClick={toggleMenu}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors active:bg-gray-200"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="w-6 h-6 text-gray-600" />
          ) : (
            <Menu className="w-6 h-6 text-gray-600" />
          )}
        </button>

        {/* Dropdown Menu */}
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-black/20 z-40" 
              onClick={toggleMenu}
              style={{ top: '64px' }} // Below navbar
            />
            
            {/* Menu Content */}
            <div className="absolute top-full right-4 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <button 
                onClick={() => handleNav('home')}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 active:bg-gray-100 ${currentView === 'home' ? 'text-blue-600 bg-blue-50' : 'text-gray-700'}`}
              >
                <Home className="w-4 h-4" />
                <span className="text-sm font-medium">Home</span>
              </button>
              <button 
                onClick={() => handleNav('about')}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 active:bg-gray-100 ${currentView === 'about' ? 'text-blue-600 bg-blue-50' : 'text-gray-700'}`}
              >
                <Info className="w-4 h-4" />
                <span className="text-sm font-medium">About Us</span>
              </button>
              <button 
                onClick={() => handleNav('contact')}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 active:bg-gray-100 ${currentView === 'contact' ? 'text-blue-600 bg-blue-50' : 'text-gray-700'}`}
              >
                <Mail className="w-4 h-4" />
                <span className="text-sm font-medium">Contact</span>
              </button>
              
              {isAdmin && (
                <>
                  <div className="h-px bg-gray-100 my-1" />
                  <button 
                    onClick={() => handleNav('admin')}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 active:bg-gray-100 ${currentView === 'admin' ? 'text-blue-600 bg-blue-50' : 'text-gray-700'}`}
                  >
                    <Settings className="w-4 h-4" />
                    <span className="text-sm font-medium">Admin</span>
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </nav>
  );
};
