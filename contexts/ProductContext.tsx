import React, { createContext, useContext, ReactNode } from 'react';
import { create } from 'zustand';
import type { Product } from '../types';
import { PRODUCTS as initialProducts } from '../constants';
import { useImageGalleryStore } from './ImageGalleryContext';

interface ProductState {
  products: Product[];
  toggleStockStatus: (productId: number) => void;
}

const LOCAL_STORAGE_KEY = 'dessertShopProductState';

type StoredProductState = {
  id: number;
  isOutOfStock: boolean;
};

const saveProductStateToStorage = (products: Product[]) => {
    try {
        const stateToStore: StoredProductState[] = products.map(p => ({
            id: p.id,
            isOutOfStock: !!p.isOutOfStock,
        }));
        window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stateToStore));
    } catch (error) {
        console.error("Error saving product state to localStorage:", error);
    }
};

const buildProducts = (): Product[] => {
    const customImages = useImageGalleryStore.getState().images;
    const storedStateJSON = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    const stateMap = storedStateJSON
      ? new Map((JSON.parse(storedStateJSON) as StoredProductState[]).map(s => [s.id, s]))
      : new Map();

    return initialProducts.map(initialProduct => {
      const storedState = stateMap.get(initialProduct.id);
      const customImage = customImages[initialProduct.id];
      return {
        ...initialProduct,
        isOutOfStock: storedState ? storedState.isOutOfStock : initialProduct.isOutOfStock,
        imageUrl: customImage || initialProduct.imageUrl,
      };
    });
};

const useProductStore = create<ProductState>((set, get) => {
    const initialState: ProductState = {
        products: buildProducts(),
        toggleStockStatus: (productId) => {
            const updatedProducts = get().products.map(p => 
              p.id === productId ? { ...p, isOutOfStock: !p.isOutOfStock } : p
            );
            saveProductStateToStorage(updatedProducts);
            set({ products: updatedProducts });
        },
    };

    // Subscribe to the image gallery store to keep products in sync
    useImageGalleryStore.subscribe(() => {
        set({ products: buildProducts() });
    });

    return initialState;
});

const ProductContext = createContext<typeof useProductStore | undefined>(undefined);

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  return <ProductContext.Provider value={useProductStore}>{children}</ProductContext.Provider>;
};

export const useProducts = () => {
  const store = useContext(ProductContext);
  if (!store) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return store();
};
