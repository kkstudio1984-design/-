
import React, { useState, useRef } from 'react';
import type { Product } from '../types';
import { useCart } from '../contexts/CartContext';
import { useAppContext } from '../contexts/AppContext';
import { useImageGallery } from '../contexts/ImageGalleryContext';
import { useProducts } from '../contexts/ProductContext';
import { PlusIcon, MinusIcon, EnvelopeIcon, ArrowUpTrayIcon, CheckIcon, XMarkIcon } from './icons';
import AddGroupItemModal from './AddGroupItemModal';
import RestockModal from './RestockModal';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { name, price, originalPrice, imageUrl, isOutOfStock } = product;
  const { addItem, removeItem, getQuantityInCart } = useCart();
  const { mode, isAdminMode } = useAppContext();
  const { toggleStockStatus } = useProducts();
  const { setImage } = useImageGallery();
  const [isGroupModalOpen, setIsGroupModalOpen] = useState(false);
  const [isRestockModalOpen, setIsRestockModalOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const quantity = getQuantityInCart(product.id);

  const handleAddToCart = () => {
    if (mode === 'group') {
      setIsGroupModalOpen(true);
    } else {
      addItem(product);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement('canvas');
            const MAX_WIDTH = 800;
            const MAX_HEIGHT = 600;
            let width = img.width;
            let height = img.height;

            if (width > height) {
                if (width > MAX_WIDTH) {
                    height *= MAX_WIDTH / width;
                    width = MAX_WIDTH;
                }
            } else {
                if (height > MAX_HEIGHT) {
                    width *= MAX_HEIGHT / height;
                    height = MAX_HEIGHT;
                }
            }

            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            ctx.drawImage(img, 0, 0, width, height);

            const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
            setPreviewImage(dataUrl);
        };
        
        if (event.target?.result && typeof event.target.result === 'string') {
             img.src = event.target.result;
        }
    };
    reader.readAsDataURL(file);
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleSaveImage = () => {
    if (previewImage) {
      setImage(product.id, previewImage);
      setPreviewImage(null);
    }
  };

  const handleCancelImage = () => {
    setPreviewImage(null);
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105 relative group flex flex-col">
        {isOutOfStock && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full z-10 shadow">
            補貨中
          </div>
        )}
        <div className="overflow-hidden relative">
          <img className={`w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500 ${isOutOfStock ? 'grayscale' : ''}`} src={previewImage || imageUrl} alt={name} loading="lazy" />
          {isAdminMode && (
            <>
              <div 
                className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center cursor-pointer"
                onClick={triggerFileUpload}
                role="button"
                aria-label={`替換 ${name} 的圖片`}
              >
                <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center">
                    <ArrowUpTrayIcon className="w-8 h-8"/>
                    <span className="text-sm font-semibold mt-1">替換圖片</span>
                </div>
              </div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageChange}
                className="hidden"
                accept="image/png, image/jpeg, image/gif, image/webp"
              />
            </>
          )}
        </div>
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="text-lg font-semibold text-gray-800 flex-grow">{name}</h3>
          <div className="flex justify-between items-center mt-4">
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-bold text-pink-500">${price}</span>
              {originalPrice && (
                <span className="text-sm text-gray-400 line-through">${originalPrice}</span>
              )}
            </div>
            <div className="flex items-center space-x-2">
              {mode === 'personal' && quantity > 0 && !isOutOfStock ? (
                <>
                  <button
                    onClick={() => removeItem(product.id)}
                    className="p-1.5 rounded-full bg-rose-100 text-rose-600 hover:bg-rose-200 transition-colors"
                    aria-label={`减少 ${name} 数量`}
                  >
                    <MinusIcon className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-semibold text-gray-700">{quantity}</span>
                  <button
                    onClick={() => addItem(product)}
                    className="p-1.5 rounded-full bg-rose-500 text-white hover:bg-rose-600 transition-colors"
                    aria-label={`增加 ${name} 數量`}
                  >
                    <PlusIcon className="w-4 h-4" />
                  </button>
                </>
              ) : (
                isOutOfStock ? (
                  <button
                    onClick={() => setIsRestockModalOpen(true)}
                    className="px-4 py-2 rounded-full bg-sky-500 text-white text-sm font-semibold hover:bg-sky-600 transition-colors flex items-center space-x-2"
                  >
                    <EnvelopeIcon className="w-4 h-4"/>
                    <span>貨到通知我</span>
                  </button>
                ) : (
                  <button
                    onClick={handleAddToCart}
                    className="px-4 py-2 rounded-full bg-rose-500 text-white text-sm font-semibold hover:bg-rose-600 transition-colors"
                  >
                    {mode === 'group' ? '加入團購' : '加入購物車'}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
         {isAdminMode && (
          <div className="p-2 border-t border-gray-100">
            {previewImage ? (
              <div className="flex space-x-2">
                <button
                  onClick={handleSaveImage}
                  className="w-1/2 py-1.5 text-xs font-bold text-white rounded-md transition-colors bg-emerald-500 hover:bg-emerald-600 flex items-center justify-center"
                >
                  <CheckIcon className="w-4 h-4 mr-1" />
                  儲存
                </button>
                <button
                  onClick={handleCancelImage}
                  className="w-1/2 py-1.5 text-xs font-bold text-white rounded-md transition-colors bg-gray-500 hover:bg-gray-600 flex items-center justify-center"
                >
                  <XMarkIcon className="w-4 h-4 mr-1" />
                  取消
                </button>
              </div>
            ) : (
              <button
                onClick={() => toggleStockStatus(product.id)}
                className={`w-full py-1.5 text-xs font-bold text-white rounded-md transition-colors ${
                  isOutOfStock
                    ? 'bg-emerald-500 hover:bg-emerald-600'
                    : 'bg-amber-500 hover:bg-amber-600'
                }`}
              >
                {isOutOfStock ? '標示為有貨' : '標示為缺貨'}
              </button>
            )}
          </div>
        )}
      </div>
      {isGroupModalOpen && (
        <AddGroupItemModal
          product={product}
          onClose={() => setIsGroupModalOpen(false)}
        />
      )}
      {isRestockModalOpen && (
        <RestockModal
          product={product}
          onClose={() => setIsRestockModalOpen(false)}
        />
      )}
    </>
  );
};

export default React.memo(ProductCard);
