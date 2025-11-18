import React, { createContext, useContext, ReactNode } from 'react';
import { create } from 'zustand';

interface ImageGalleryState {
  images: Record<number, string>; // Key: productId, Value: base64 data URL
  setImage: (productId: number, dataUrl: string) => void;
}

const LOCAL_STORAGE_KEY_GALLERY = 'dessertShopImageGallery';

const saveGalleryToStorage = (images: Record<number, string>) => {
  try {
    const json = JSON.stringify(images);
    window.localStorage.setItem(LOCAL_STORAGE_KEY_GALLERY, json);
  } catch (error) {
    console.error("Error saving image gallery to localStorage:", error);
  }
};

const loadGalleryFromStorage = (): Record<number, string> => {
  try {
    const storedJson = window.localStorage.getItem(LOCAL_STORAGE_KEY_GALLERY);
    return storedJson ? JSON.parse(storedJson) : {};
  } catch (error) {
    console.error("Error loading image gallery from localStorage:", error);
    return {};
  }
};

export const useImageGalleryStore = create<ImageGalleryState>((set) => ({
  images: loadGalleryFromStorage(),
  setImage: (productId, dataUrl) => set(state => {
    const newImages = { ...state.images, [productId]: dataUrl };
    saveGalleryToStorage(newImages);
    return { images: newImages };
  }),
}));

const ImageGalleryContext = createContext<typeof useImageGalleryStore | undefined>(undefined);

export const ImageGalleryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  return <ImageGalleryContext.Provider value={useImageGalleryStore}>{children}</ImageGalleryContext.Provider>;
};

export const useImageGallery = () => {
  const store = useContext(ImageGalleryContext);
  if (!store) {
    throw new Error('useImageGallery must be used within an ImageGalleryProvider');
  }
  return store();
};
