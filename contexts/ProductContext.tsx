import React, { createContext, useContext, ReactNode } from 'react';
import { create } from 'zustand';
import type { Product } from '../types';
import { PRODUCTS as initialProducts } from '../constants';

// A single key for all user modifications to products
const LOCAL_STORAGE_KEY = 'dessertShopProductModifications';

// Type for the stored modifications. We store a map of productId to its changes.
type ProductModifications = Record<number, {
    isOutOfStock?: boolean;
    imageUrl?: string;
}>;

// Function to load modifications from localStorage
const loadModifications = (): ProductModifications => {
    try {
        const storedJson = window.localStorage.getItem(LOCAL_STORAGE_KEY);
        return storedJson ? JSON.parse(storedJson) : {};
    } catch (error) {
        console.error("Error loading product modifications from localStorage:", error);
        return {};
    }
};

// Function to save modifications to localStorage
const saveModifications = (modifications: ProductModifications) => {
    try {
        const json = JSON.stringify(modifications);
        window.localStorage.setItem(LOCAL_STORAGE_KEY, json);
    } catch (error) {
        console.error("Error saving product modifications to localStorage:", error);
    }
};

// Function to apply modifications to the initial product list
const getInitialProducts = (): Product[] => {
    const modifications = loadModifications();
    return initialProducts.map(product => {
        const mod = modifications[product.id];
        if (mod) {
            return { ...product, ...mod };
        }
        return product;
    });
};

interface ProductState {
  products: Product[];
  toggleStockStatus: (productId: number) => void;
  updateProductImage: (productId: number, dataUrl: string) => void;
}

const useProductStore = create<ProductState>((set, get) => ({
    products: getInitialProducts(),

    toggleStockStatus: (productId) => {
        const updatedProducts = get().products.map(p =>
          p.id === productId ? { ...p, isOutOfStock: !p.isOutOfStock } : p
        );
        
        // Update localStorage
        const modifications = loadModifications();
        const productMod = modifications[productId] || {};
        const product = updatedProducts.find(p => p.id === productId);
        if (product) {
            productMod.isOutOfStock = product.isOutOfStock;
            modifications[productId] = productMod;
            saveModifications(modifications);
        }

        // Update state
        set({ products: updatedProducts });
    },

    updateProductImage: (productId, dataUrl) => {
        const updatedProducts = get().products.map(p =>
            p.id === productId ? { ...p, imageUrl: dataUrl } : p
        );

        // Update localStorage
        const modifications = loadModifications();
        const productMod = modifications[productId] || {};
        productMod.imageUrl = dataUrl;
        modifications[productId] = productMod;
        saveModifications(modifications);

        // Update state
        set({ products: updatedProducts });
    }
}));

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
