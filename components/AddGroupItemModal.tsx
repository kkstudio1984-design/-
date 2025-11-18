import React, { useState } from 'react';
import type { Product } from '../types';
import { useCart } from '../contexts/CartContext';
import { PlusIcon, MinusIcon, XMarkIcon } from './icons';

interface AddGroupItemModalProps {
  product: Product;
  onClose: () => void;
}

const AddGroupItemModal: React.FC<AddGroupItemModalProps> = ({ product, onClose }) => {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const { addGroupItem } = useCart();
  const [error, setError] = useState('');

  const handleAdd = () => {
    if (!name.trim()) {
      setError('姓名是必填欄位。');
      return;
    }
    addGroupItem(product, name.trim(), quantity);
    onClose();
  };

  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="addGroupItemModalTitle"
    >
      <div 
        className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 relative"
        onClick={e => e.stopPropagation()}
      >
        <button 
            onClick={onClose} 
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="關閉視窗"
        >
          <XMarkIcon className="w-6 h-6" />
        </button>

        <h2 id="addGroupItemModalTitle" className="text-2xl font-bold text-gray-800 mb-2">加入團購</h2>
        <div className="flex items-center space-x-4 mb-6 border-b pb-4">
            <img src={product.imageUrl} alt={product.name} className="w-20 h-20 rounded-lg object-cover" />
            <div>
                <p className="font-semibold text-lg text-gray-800">{product.name}</p>
                <p className="text-pink-500 font-bold text-xl">${product.price}</p>
            </div>
        </div>

        <div className="space-y-4">
            <div>
                <label htmlFor="memberName" className="block text-sm font-medium text-gray-700 mb-1">團員姓名</label>
                <input
                    type="text"
                    id="memberName"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-pink-500 focus:border-pink-500"
                    placeholder="例如：陳小姐"
                />
            </div>

            <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700">數量</label>
                <div className="flex items-center space-x-3">
                    <button
                        onClick={() => setQuantity(q => Math.max(1, q - 1))}
                        className="p-2 rounded-full bg-rose-100 text-rose-600 hover:bg-rose-200 transition-colors"
                        aria-label="減少數量"
                    >
                        <MinusIcon className="w-5 h-5" />
                    </button>
                    <span className="w-10 text-center font-semibold text-lg text-gray-800">{quantity}</span>
                    <button
                        onClick={() => setQuantity(q => q + 1)}
                        className="p-2 rounded-full bg-rose-100 text-rose-600 hover:bg-rose-200 transition-colors"
                        aria-label="增加數量"
                    >
                        <PlusIcon className="w-5 h-5" />
                    </button>
                </div>
            </div>
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        </div>

        <div className="mt-6">
            <button
                onClick={handleAdd}
                className="w-full bg-pink-500 text-white font-bold py-3 rounded-lg hover:bg-pink-600 transition-all shadow-lg hover:shadow-xl"
            >
                確認加入
            </button>
        </div>
      </div>
    </div>
  );
};

export default AddGroupItemModal;