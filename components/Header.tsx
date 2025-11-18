
import React from 'react';
import { LogoIcon, ShoppingCartIcon, UsersIcon, CakeIcon, Cog6ToothIcon } from './icons';
import { useCart } from '../contexts/CartContext';
import { useAppContext } from '../contexts/AppContext';

const ModeSwitcher: React.FC = () => {
    const { mode, setMode } = useAppContext();
    const { clearCart } = useCart();

    const handleModeChange = (newMode: 'personal' | 'group') => {
        if (mode === newMode) return;
        
        const personalCartItems = useCart.getState().items;
        const groupCartItems = useCart.getState().groupItems;
        const isCartEmpty = mode === 'personal' ? personalCartItems.length === 0 : groupCartItems.length === 0;

        if (!isCartEmpty) {
            if (window.confirm('切換模式將會清空目前的購物車，確定要切換嗎？')) {
                clearCart();
                setMode(newMode);
            }
        } else {
            setMode(newMode);
        }
    };
    
    return (
        <div className="flex items-center space-x-2 bg-rose-100 p-1 rounded-full">
            <button
                onClick={() => handleModeChange('personal')}
                className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors ${
                    mode === 'personal' ? 'bg-white text-rose-600 shadow' : 'text-gray-600 hover:bg-rose-200'
                }`}
            >
                <CakeIcon className="w-5 h-5 inline-block sm:mr-1" />
                <span className="hidden sm:inline">個人訂購</span>
            </button>
            <button
                onClick={() => handleModeChange('group')}
                className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors ${
                    mode === 'group' ? 'bg-white text-rose-600 shadow' : 'text-gray-600 hover:bg-rose-200'
                }`}
            >
                <UsersIcon className="w-5 h-5 inline-block sm:mr-1" />
                <span className="hidden sm:inline">團購主模式</span>
            </button>
        </div>
    );
};

const AdminModeToggle: React.FC = () => {
    const { isAdminMode, toggleAdminMode } = useAppContext();

    return (
        <button
            onClick={toggleAdminMode}
            className={`p-2 rounded-full transition-colors ${
                isAdminMode ? 'bg-rose-600 text-white' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
            }`}
            aria-label={isAdminMode ? '停用管理員模式' : '啟用管理員模式'}
            title={isAdminMode ? '停用管理員模式' : '啟用管理員模式'}
        >
            <Cog6ToothIcon className="w-5 h-5" />
        </button>
    );
};


const Header: React.FC = () => {
  const { totalItems } = useCart();

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <div className="flex items-center">
             <a href="/" aria-label="Home 33°C Handmade Dessert - 首頁">
                <LogoIcon className="h-20 w-auto text-gray-800" />
            </a>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <ModeSwitcher />
            <AdminModeToggle />
            <a href="#cart-section" className="relative p-2" aria-label={`查看購物車，共 ${totalItems} 件商品`}>
              <ShoppingCartIcon className="h-7 w-7 text-gray-600" />
              {totalItems > 0 && (
                <span 
                  key={totalItems}
                  className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pop"
                >
                  {totalItems}
                </span>
              )}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
