
import React, { useMemo } from 'react';
import type { Product } from './types';
import { CartProvider, useCart } from './contexts/CartContext';
import { AppProvider } from './contexts/AppContext';
import { ProductProvider, useProducts } from './contexts/ProductContext';
import { ImageGalleryProvider } from './contexts/ImageGalleryContext';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import Announcement from './components/Announcement';
import { ShoppingCartIcon } from './components/icons';

// FIX: The `reduce` accumulator is explicitly typed using a generic argument to ensure TypeScript correctly infers the type of the grouped products object, preventing mapping errors.
const groupProductsByCategory = (products: Product[]): Record<string, Product[]> => {
  return products.reduce<Record<string, Product[]>>((acc, product) => {
    const { category } = product;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(product);
    return acc;
  }, {});
};

const FloatingCartButton: React.FC = () => {
  const { totalItems } = useCart();
  if (totalItems === 0) return null;

  return (
    <a 
      href="#cart-section"
      className="lg:hidden fixed bottom-6 right-6 bg-pink-500 text-white p-4 rounded-full shadow-lg flex items-center justify-center z-30 transition-transform hover:scale-110"
      aria-label={`查看購物車，共 ${totalItems} 件商品`}
    >
      <ShoppingCartIcon className="w-6 h-6" />
      <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-pink-500">
        {totalItems}
      </span>
    </a>
  );
};

const ProductList: React.FC = () => {
  const { products } = useProducts();
  const productsByCategory = useMemo(() => groupProductsByCategory(products), [products]);

  return (
    <div className="w-full lg:w-2/3">
      {/* FIX: Explicitly type the destructured arguments from `Object.entries` to resolve a type inference issue where `productList` was being inferred as `unknown`. */}
      {Object.entries(productsByCategory).map(([category, productList]: [string, Product[]]) => (
        <section key={category} className="mb-12">
          <h2 className="text-3xl font-bold text-gray-700 mb-6 pb-2 border-b-2 border-rose-200">{category}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {productList.map(product => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

const AppContent: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <Announcement />
        <div className="flex flex-col lg:flex-row lg:space-x-8">
          <ProductList />
          <Cart />
        </div>
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>甜點免運計算機 &copy; 2024. All Rights Reserved.</p>
        <p className="mt-1">用心製作每一份甜點，溫暖您的心。</p>
      </footer>
      <FloatingCartButton />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <ImageGalleryProvider>
        <ProductProvider>
          <CartProvider>
            <AppContent />
          </CartProvider>
        </ProductProvider>
      </ImageGalleryProvider>
    </AppProvider>
  );
};

export default App;
