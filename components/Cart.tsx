
import React, { useState, useEffect, useRef } from 'react';
import type { CartItem } from '../types';
import { useCart } from '../contexts/CartContext';
import { useAppContext } from '../contexts/AppContext';
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from '../constants';
import { PlusIcon, MinusIcon, ShoppingCartIcon, ClipboardDocumentListIcon } from './icons';
import GroupCart from './GroupCart';
import Confetti from './Confetti';


const PersonalCartItemRow: React.FC<{ item: CartItem }> = React.memo(({ item }) => {
    const { addItem, removeItem } = useCart();

    return (
        <div className="flex items-center justify-between py-3 border-b border-rose-100">
            <div className="flex items-center space-x-3">
                <img src={item.imageUrl} alt={item.name} className="w-14 h-14 rounded-md object-cover" loading="lazy" />
                <div>
                    <p className="font-semibold text-gray-800">{item.name}</p>
                    <p className="text-sm text-gray-500">${item.price}</p>
                </div>
            </div>
            <div className="flex items-center space-x-2">
                <button onClick={() => removeItem(item.id)} className="p-1 rounded-full bg-rose-100 text-rose-600 hover:bg-rose-200 transition-colors">
                    <MinusIcon className="w-4 h-4" />
                </button>
                <span className="w-6 text-center font-semibold text-gray-700">{item.quantity}</span>
                <button onClick={() => addItem(item)} className="p-1 rounded-full bg-rose-100 text-rose-600 hover:bg-rose-200 transition-colors">
                    <PlusIcon className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
});

export const FreeShippingProgress: React.FC<{ subtotal: number }> = ({ subtotal }) => {
    const progress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
    const amountNeeded = FREE_SHIPPING_THRESHOLD - subtotal;

    if (subtotal >= FREE_SHIPPING_THRESHOLD) {
        return (
            <div className="text-center bg-emerald-100 text-emerald-700 p-4 rounded-lg">
                <p className="font-bold text-lg">太棒了！您已成功解鎖免運服務！ ヾ(≧ ▽ ≦)ゝ</p>
                <p className="text-sm">我們馬上為您準備美味的甜點！</p>
            </div>
        );
    }
    
    const getMotivationalSubtext = () => {
        if (subtotal < 500) return `再買 ${500 - subtotal} 元就能達標第一個里程碑！ ( •̀ ω •́ )✧`;
        if (subtotal < 1000) return `做得好！距離免運門檻又更近了！ (❁´◡\`❁)`;
        if (subtotal < 1500) return `太厲害了！已超過一半！ (´▽\`ʃ♡ƪ)`;
        if (subtotal < 2000) return `購物車越來越豐富了呢！加油！ ( $ _ $ )`;
        if (subtotal < 2500) return `就快成功了！再加點什麼吧！ ( •̀ ω •́ )y`;
        return `快把喜歡的甜點帶回家吧！ ヾ(≧ ▽ ≦)ゝ`;
    };

    return (
        <div className="bg-rose-100 p-4 rounded-lg">
            <div className="text-center mb-2">
                <p className="font-semibold text-rose-800">
                  哇！只差 <span className="text-2xl font-bold text-pink-500">${amountNeeded}</span> 就能享受免運了！
                </p>
                <p className="text-sm text-rose-600">{getMotivationalSubtext()}</p>
            </div>
            <div className="w-full bg-rose-200 rounded-full h-3 overflow-hidden">
                <div
                    className="bg-pink-500 h-3 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
        </div>
    );
};

const PersonalCart: React.FC = () => {
    const { items, clearCart, totalItems, subtotal } = useCart();
    const shippingFee = subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD ? SHIPPING_FEE : 0;
    const total = subtotal + shippingFee;
    const isEmpty = items.length === 0;

    const [showConfetti, setShowConfetti] = useState(false);
    const prevSubtotalRef = useRef(subtotal);
    const [isCopied, setIsCopied] = useState(false);
    const [ordererName, setOrdererName] = useState('');
    const [ordererLine, setOrdererLine] = useState('');
    const [formError, setFormError] = useState('');


    useEffect(() => {
        if (prevSubtotalRef.current < FREE_SHIPPING_THRESHOLD && subtotal >= FREE_SHIPPING_THRESHOLD) {
            setShowConfetti(true);
            const timer = setTimeout(() => setShowConfetti(false), 5000); // Confetti lasts for 5 seconds
            return () => clearTimeout(timer);
        }
        prevSubtotalRef.current = subtotal;
    }, [subtotal]);

    const handleCopyToClipboard = () => {
        if (isEmpty || isCopied) return;

        if (!ordererName.trim()) {
            setFormError('請務必填寫姓名！');
            return;
        }
        setFormError('');

        const ordererInfo = `【訂購人資訊】\n姓名：${ordererName.trim()}${ordererLine.trim() ? `\nLINE ID：${ordererLine.trim()}` : ''}`;
        const orderDetails = items.map(item => `- ${item.name} x ${item.quantity}`).join('\n');
        
        const message = `${ordererInfo}\n\n你好，我想要訂購以下甜點：\n\n${orderDetails}\n\n--------------------\n商品小計：$${subtotal}\n運費：$${shippingFee}\n總金額：$${total}\n--------------------\n\n感謝！`;

        navigator.clipboard.writeText(message.trim()).then(() => {
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        }).catch(err => {
            console.error('無法複製到剪貼簿：', err);
            alert('複製失敗，請手動選取複製。');
        });
    };


    return (
        <>
            {showConfetti && <Confetti />}
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                    <ShoppingCartIcon className="w-7 h-7 mr-2 text-pink-500"/>
                    我的購物車
                </h2>
                {!isEmpty && (
                    <button onClick={clearCart} className="text-sm text-gray-500 hover:text-red-500 transition-colors">
                        清空購物車
                    </button>
                )}
            </div>
            
            {isEmpty ? (
                <div className="text-center py-16 flex flex-col items-center space-y-4">
                    <ShoppingCartIcon className="w-20 h-20 text-rose-100" />
                    <p className="text-gray-500">您的購物車是空的，</p>
                    <p className="text-gray-500">快去逛逛美味的甜點吧！</p>
                </div>
            ) : (
                <>
                    <div className="max-h-64 overflow-y-auto pr-2 mb-4">
                        {items.map(item => (
                            <PersonalCartItemRow key={item.id} item={item} />
                        ))}
                    </div>

                    <div className="space-y-4">
                        <FreeShippingProgress subtotal={subtotal} />

                        <fieldset className="border border-rose-200 rounded-lg p-4 space-y-3">
                            <legend className="px-2 font-semibold text-gray-700 text-sm">訂購人資訊</legend>
                             <div>
                                <label htmlFor="ordererName" className="block text-sm font-medium text-gray-700 mb-1">姓名</label>
                                <input
                                    type="text"
                                    id="ordererName"
                                    value={ordererName}
                                    onChange={e => { setOrdererName(e.target.value); setFormError(''); }}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-pink-500 focus:border-pink-500"
                                    placeholder="必填"
                                />
                            </div>
                            <div>
                                <label htmlFor="ordererLine" className="block text-sm font-medium text-gray-700 mb-1">LINE ID (選填)</label>
                                <input
                                    type="text"
                                    id="ordererLine"
                                    value={ordererLine}
                                    onChange={e => setOrdererLine(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-pink-500 focus:border-pink-500"
                                />
                            </div>
                            {formError && <p className="text-red-500 text-sm text-center pt-1">{formError}</p>}
                        </fieldset>

                        <div className="border-t border-rose-100 pt-4 space-y-2 text-gray-600">
                            <div className="flex justify-between">
                                <span>小計 ({totalItems} 件商品)</span>
                                <span className="font-semibold">${subtotal}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>運費</span>
                                <span className="font-semibold">${shippingFee}</span>
                            </div>
                            <div className="flex justify-between text-xl font-bold text-gray-800 pt-2 border-t border-rose-200">
                                <span>總計</span>
                                <span>${total}</span>
                            </div>
                        </div>

                        <button 
                          onClick={handleCopyToClipboard}
                          disabled={isEmpty || isCopied}
                          className={`w-full font-bold py-3 rounded-lg flex items-center justify-center transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:bg-gray-400 disabled:shadow-inner disabled:cursor-not-allowed disabled:transform-none ${
                              isCopied
                                  ? '!bg-emerald-500 text-white'
                                  : 'bg-pink-500 text-white hover:bg-pink-600'
                          }`}
                        >
                          {isCopied ? (
                            '已複製！'
                          ) : (
                            <>
                              <ClipboardDocumentListIcon className="w-5 h-5 mr-2" />
                              <span>一鍵複製訂單</span>
                            </>
                          )}
                        </button>
                    </div>
                </>
            )}
        </>
    )
}


const Cart: React.FC = () => {
  const { mode } = useAppContext();
  
  return (
    <aside id="cart-section" className="lg:w-1/3 lg:sticky lg:top-24 h-fit bg-white rounded-2xl shadow-xl p-6 lg:mt-0 mt-12">
      {mode === 'group' ? <GroupCart /> : <PersonalCart />}
    </aside>
  );
};

export default Cart;
