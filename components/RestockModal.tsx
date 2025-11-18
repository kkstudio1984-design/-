
import React, { useState, FormEvent } from 'react';
import type { Product } from '../types';
import { XMarkIcon, EnvelopeIcon } from './icons';

interface RestockModalProps {
  product: Product;
  onClose: () => void;
}

const RestockModal: React.FC<RestockModalProps> = ({ product, onClose }) => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError('請輸入有效的 Email 地址。');
      return;
    }
    setError('');
    // In a real application, you would send this data to your backend.
    console.log(`Restock notification requested for ${product.name} by ${email}`);
    setIsSubmitted(true);
    setTimeout(() => {
        onClose();
    }, 3000); // Auto close after 3 seconds
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="restockModalTitle"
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

        {isSubmitted ? (
          <div className="text-center py-8">
            <h2 className="text-2xl font-bold text-emerald-600 mb-2">登記成功！</h2>
            <p className="text-gray-600">感謝您的登記！</p>
            <p className="text-gray-600">商品到貨後，我們會第一時間通知您。</p>
          </div>
        ) : (
          <>
            <h2 id="restockModalTitle" className="text-2xl font-bold text-gray-800 mb-2">貨到通知我</h2>
            <p className="text-gray-500 mb-4">商品「{product.name}」目前正在補貨中，請留下您的 Email，貨到時我們將立即通知您！</p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="restock-email" className="block text-sm font-medium text-gray-700 sr-only">Email 地址</label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <EnvelopeIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                        type="email"
                        id="restock-email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-pink-500 focus:border-pink-500"
                        placeholder="your.email@example.com"
                        required
                    />
                </div>
              </div>
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <button
                type="submit"
                className="w-full bg-pink-500 text-white font-bold py-3 rounded-lg hover:bg-pink-600 transition-all shadow-lg hover:shadow-xl"
              >
                確認登記
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default RestockModal;
