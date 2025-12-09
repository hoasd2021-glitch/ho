import React from 'react';
import { ShoppingCart, Search, Menu, Zap, Settings, Store, Heart, Banknote } from 'lucide-react';
import { APP_NAME } from '../constants';
import { ViewState, Currency } from '../types';

interface NavbarProps {
  cartCount: number;
  favoritesCount: number;
  onCartClick: () => void;
  onFavoritesClick: () => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  currency: Currency;
  onToggleCurrency: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  cartCount, 
  favoritesCount,
  onCartClick, 
  onFavoritesClick,
  searchTerm, 
  onSearchChange,
  currentView,
  onNavigate,
  currency,
  onToggleCurrency
}) => {
  return (
    <nav className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="flex-shrink-0 flex items-center gap-2 cursor-pointer"
            onClick={() => onNavigate(ViewState.HOME)}
          >
            <div className="bg-primary p-1.5 rounded-lg">
                <Zap className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight hidden sm:block">{APP_NAME}</span>
          </div>

          {/* Search Bar - Only show in Home view or Favorites */}
          <div className={`flex-1 max-w-lg mx-4 transition-opacity duration-200 ${currentView === ViewState.ADMIN ? 'opacity-0 pointer-events-none hidden md:block' : 'opacity-100'}`}>
            <div className="relative">
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pr-10 pl-3 py-2 border border-gray-300 rounded-full leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm transition duration-150 ease-in-out"
                placeholder="ابحث عن منتج..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                disabled={currentView === ViewState.ADMIN}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
             {/* Currency Toggle */}
             <button
              onClick={onToggleCurrency}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-bold bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
              title="تغيير العملة"
            >
              <Banknote className="w-4 h-4" />
              <span>{currency === 'SAR' ? 'ر.س' : 'USD'}</span>
            </button>

            <div className="h-6 w-px bg-gray-200 mx-1 hidden sm:block"></div>

            {/* Admin Toggle */}
            <button
              onClick={() => onNavigate(currentView === ViewState.ADMIN ? ViewState.HOME : ViewState.ADMIN)}
              className={`p-2 rounded-full transition-colors focus:outline-none flex items-center gap-2 ${
                currentView === ViewState.ADMIN 
                  ? 'bg-primary text-white' 
                  : 'text-gray-600 hover:text-primary hover:bg-blue-50'
              }`}
              title={currentView === ViewState.ADMIN ? "العودة للمتجر" : "لوحة المشرف"}
            >
              {currentView === ViewState.ADMIN ? (
                <>
                  <Store className="h-6 w-6" />
                  <span className="text-sm font-bold hidden sm:inline">المتجر</span>
                </>
              ) : (
                <Settings className="h-6 w-6" />
              )}
            </button>

            {/* Favorites Button */}
            <button
              onClick={onFavoritesClick}
              className={`relative p-2 rounded-full transition-colors focus:outline-none ${
                currentView === ViewState.FAVORITES 
                ? 'text-red-500 bg-red-50' 
                : 'text-gray-600 hover:text-red-500 hover:bg-red-50'
              }`}
              aria-label="المفضلة"
            >
              <Heart className={`h-6 w-6 ${currentView === ViewState.FAVORITES ? 'fill-current' : ''}`} />
              {favoritesCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-500 rounded-full min-w-[18px]">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={onCartClick}
              className="relative p-2 rounded-full text-gray-600 hover:text-primary hover:bg-blue-50 transition-colors focus:outline-none"
              aria-label="عربة التسوق"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-primary rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            
            <button className="sm:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 focus:outline-none">
                <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;