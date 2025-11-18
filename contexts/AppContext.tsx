
import React, { createContext, useContext, ReactNode } from 'react';
import { create } from 'zustand';

type Mode = 'personal' | 'group';

interface AppState {
  mode: Mode;
  setMode: (mode: Mode) => void;
  isAdminMode: boolean;
  toggleAdminMode: () => void;
}

const useAppStore = create<AppState>((set) => ({
  mode: 'personal',
  setMode: (mode) => set({ mode }),
  isAdminMode: false,
  toggleAdminMode: () => set(state => ({ isAdminMode: !state.isAdminMode })),
}));

const AppContext = createContext<typeof useAppStore | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  return <AppContext.Provider value={useAppStore}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const store = useContext(AppContext);
  if (!store) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return store();
};

// Export the raw store for direct access if needed
useAppContext.getState = useAppStore.getState;
