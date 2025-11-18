
import React, { createContext, useContext, ReactNode, useMemo } from 'react';
import { create } from 'zustand';
import type { Product, CartItem, GroupCartItem } from '../types';
import { useAppContext } from './AppContext';

interface CartState {
  items: CartItem[];
  groupItems: GroupCartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  addGroupItem: (product: Product, memberName: string, quantity: number) => void;
  removeGroupItem: (productId: number, memberName: string) => void;
  updateGroupItemQuantity: (productId: number, memberName: string, newQuantity: number) => void;
  clearCart: () => void;
}

const useCartStore = create<CartState>((set) => ({
  items: [],
  groupItems: [],
  addItem: (product) => set(state => {
    const existingItem = state.items.find(item => item.id === product.id);
    if (existingItem) {
      return { items: state.items.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) };
    }
    return { items: [...state.items, { ...product, quantity: 1 }] };
  }),
  removeItem: (productId) => set(state => {
    const existingItem = state.items.find(item => item.id === productId);
    if (existingItem && existingItem.quantity > 1) {
      return { items: state.items.map(item => item.id === productId ? { ...item, quantity: item.quantity - 1 } : item) };
    }
    return { items: state.items.filter(item => item.id !== productId) };
  }),
  addGroupItem: (product, memberName, quantity) => set(state => {
    const existingItemIndex = state.groupItems.findIndex(item => item.id === product.id && item.memberName === memberName);
    if (existingItemIndex > -1) {
      const newGroupItems = [...state.groupItems];
      newGroupItems[existingItemIndex].quantity += quantity;
      return { groupItems: newGroupItems };
    }
    return { groupItems: [...state.groupItems, { ...product, quantity, memberName }] };
  }),
  removeGroupItem: (productId, memberName) => set(state => ({
    groupItems: state.groupItems.filter(item => !(item.id === productId && item.memberName === memberName))
  })),
  updateGroupItemQuantity: (productId, memberName, newQuantity) => set(state => {
      if (newQuantity <= 0) {
          return { groupItems: state.groupItems.filter(item => !(item.id === productId && item.memberName === memberName)) };
      }
      return {
          groupItems: state.groupItems.map(item =>
              (item.id === productId && item.memberName === memberName)
                  ? { ...item, quantity: newQuantity }
                  : item
          )
      };
  }),
  clearCart: () => set(state => {
    // This now needs to know the mode to clear the correct cart.
    // We will get mode from useAppContext inside the component and call the right clear function.
    // For now, this is a placeholder, the logic is handled in the hook.
    const { mode } = useAppContext.getState();
    if (mode === 'group') {
      return { groupItems: [] };
    }
    return { items: [] };
  }),
}));

// We are creating a context to provide the Zustand store.
// This is not strictly necessary but can be good practice for dependency injection in tests.
const CartContext = createContext<typeof useCartStore | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  return <CartContext.Provider value={useCartStore}>{children}</CartContext.Provider>;
};

// Custom hook that provides mode-aware cart data
export const useCart = () => {
    const store = useContext(CartContext);
    if (!store) {
        throw new Error('useCart must be used within a CartProvider');
    }
    
    const { mode } = useAppContext();
    const state = store(); // Get current state from the store

    const personalItems = state.items;
    const groupItems = state.groupItems;

    const { totalItems, subtotal } = useMemo(() => {
        const currentItems = mode === 'group' ? groupItems : personalItems;
        const total = currentItems.reduce((acc, item) => acc + item.quantity, 0);
        const sub = currentItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
        return { totalItems: total, subtotal: sub };
    }, [mode, personalItems, groupItems]);


    const getQuantityInCart = (productId: number): number => {
        if (mode === 'group') return 0; // Not applicable for group mode on product card
        return personalItems.find(item => item.id === productId)?.quantity || 0;
    };

    const clearCart = () => {
        if (mode === 'group') {
            useCartStore.setState({ groupItems: [] });
        } else {
            useCartStore.setState({ items: [] });
        }
    };

    return {
        // Mode-specific data
        items: mode === 'group' ? groupItems : personalItems,
        totalItems,
        subtotal,

        // Personal mode actions
        addItem: state.addItem,
        removeItem: state.removeItem,
        getQuantityInCart,
        
        // Group mode actions
        groupItems,
        addGroupItem: state.addGroupItem,
        removeGroupItem: state.removeGroupItem,
        updateGroupItemQuantity: state.updateGroupItemQuantity,

        // Common actions
        clearCart,
    };
};

// Export the raw store for direct access if needed (e.g., in ModeSwitcher)
export const { getState } = useCartStore;
// FIX: Attach getState to the useCart hook for consistent access pattern with useAppContext.
useCart.getState = useCartStore.getState;
