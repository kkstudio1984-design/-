
import React, { useMemo, useState, useEffect, useRef } from 'react';
import { useCart } from '../contexts/CartContext';
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from '../constants';
import { FreeShippingProgress } from './Cart';
import { PlusIcon, MinusIcon, ShoppingCartIcon, UsersIcon, ClipboardDocumentListIcon, XMarkIcon } from './icons';
import type { GroupCartItem } from '../types';
import Confetti from './Confetti';

type MemberOrder = {
    memberName: string;
    items: GroupCartItem[];
    subtotal: number;
};

type ProductSummary = {
    name: string;
    imageUrl: string;
    quantity: number;
};

// Memoized component for rendering a single member's order
const MemberOrderCard: React.FC<{
    member: MemberOrder;
    onRemoveMember: (name: string) => void;
    onUpdateQuantity: (productId: number, memberName: string, newQuantity: number) => void;
}> = React.memo(({ member, onRemoveMember, onUpdateQuantity }) => {
    return (
        <div className="bg-rose-50/50 p-3 rounded-lg">
            <div className="flex justify-between items-center mb-2">
                <div>
                    <p className="font-bold text-gray-800">{member.memberName}</p>
                </div>
                <div className="flex items-center space-x-2">
                    <p className="font-semibold text-pink-500">${member.subtotal}</p>
                    <button onClick={() => onRemoveMember(member.memberName)} className="text-gray-400 hover:text-red-500">
                        <XMarkIcon className="w-4 h-4" />
                    </button>
                </div>
            </div>
            <div className="space-y-2 border-t border-rose-100 pt-2">
                {member.items.map(item => (
                    <div key={item.id} className="flex items-center justify-between text-sm">
                        <span className="text-gray-700">{item.name}</span>
                        <div className="flex items-center space-x-2">
                            <button onClick={() => onUpdateQuantity(item.id, member.memberName, item.quantity - 1)} className="p-0.5 rounded-full bg-rose-100 text-rose-600 hover:bg-rose-200"><MinusIcon className="w-3 h-3" /></button>
                            <span className="w-4 text-center font-medium">{item.quantity}</span>
                            <button onClick={() => onUpdateQuantity(item.id, member.memberName, item.quantity + 1)} className="p-0.5 rounded-full bg-rose-100 text-rose-600 hover:bg-rose-200"><PlusIcon className="w-3 h-3" /></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
});

// Memoized component for rendering a single item in the product summary
const ProductSummaryItem: React.FC<{ product: ProductSummary }> = React.memo(({ product }) => {
    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
                <img src={product.imageUrl} alt={product.name} className="w-10 h-10 rounded-md object-cover" loading="lazy"/>
                <span className="text-gray-700">{product.name}</span>
            </div>
            <span className="font-bold text-lg text-pink-500">x {product.quantity}</span>
        </div>
    );
});


const GroupCart: React.FC = () => {
    const { groupItems, clearCart, updateGroupItemQuantity } = useCart();
    const [view, setView] = useState<'members' | 'summary'>('members');

    const { members, productSummary, subtotal, totalItems } = useMemo(() => {
        const memberMap: Record<string, MemberOrder> = {};
        const productSummaryMap: Record<number, ProductSummary & { id: number }> = {};

        for (const item of groupItems) {
            const memberId = item.memberName;
            if (!memberMap[memberId]) {
                memberMap[memberId] = {
                    memberName: item.memberName,
                    items: [],
                    subtotal: 0,
                };
            }
            memberMap[memberId].items.push(item);
            memberMap[memberId].subtotal += item.price * item.quantity;
            
            if (!productSummaryMap[item.id]) {
                productSummaryMap[item.id] = { id: item.id, name: item.name, imageUrl: item.imageUrl, quantity: 0 };
            }
            productSummaryMap[item.id].quantity += item.quantity;
        }

        const members = Object.values(memberMap).sort((a, b) => a.memberName.localeCompare(b.memberName));
        const productSummary = Object.values(productSummaryMap).sort((a, b) => a.name.localeCompare(b.name));
        const subtotal = members.reduce((acc, member) => acc + member.subtotal, 0);
        const totalItems = groupItems.reduce((acc, item) => acc + item.quantity, 0);

        return { members, productSummary, subtotal, totalItems };
    }, [groupItems]);

    const shippingFee = subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD ? SHIPPING_FEE : 0;
    const total = subtotal + shippingFee;
    const isEmpty = groupItems.length === 0;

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
            setFormError('請務必填寫團購主姓名！');
            return;
        }
        setFormError('');

        const ordererInfo = `【團購主資訊】\n姓名：${ordererName.trim()}${ordererLine.trim() ? `\nLINE ID：${ordererLine.trim()}` : ''}`;
        const summaryText = productSummary.map(p => `- ${p.name} x ${p.quantity}`).join('\n');

        const membersText = members.map(m => {
            const itemsText = m.items.map(i => `  - ${i.name} x ${i.quantity}`).join('\n');
            return `- ${m.memberName}\n${itemsText}`;
        }).join('\n\n');

        const message = `你好，這是我們的團購訂單：\n\n${ordererInfo}\n\n【訂單總覽】\n${summaryText}\n\n【團員明細】\n${membersText}\n\n--------------------\n商品小計 (${totalItems} 件): $${subtotal}\n運費: $${shippingFee}\n總金額: $${total}\n--------------------\n\n感謝！`;

        navigator.clipboard.writeText(message.trim()).then(() => {
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        }).catch(err => {
            console.error('無法複製到剪貼簿：', err);
            alert('複製失敗，請手動選取複製。');
        });
    };

    const handleRemoveMember = (memberName: string) => {
        if (window.confirm(`確定要移除團員「${memberName}」的所有訂單嗎？`)) {
            groupItems.forEach(item => {
                if (item.memberName === memberName) {
                    updateGroupItemQuantity(item.id, memberName, 0);
                }
            });
        }
    }

    return (
        <>
            {showConfetti && <Confetti />}
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                    <UsersIcon className="w-7 h-7 mr-2 text-pink-500" />
                    團購訂單
                </h2>
                {!isEmpty && (
                    <button onClick={() => {
                        if (window.confirm('確定要清空整個團購訂單嗎？')) clearCart();
                    }} className="text-sm text-gray-500 hover:text-red-500 transition-colors">
                        清空訂單
                    </button>
                )}
            </div>

            {isEmpty ? (
                <div className="text-center py-16 flex flex-col items-center space-y-4">
                    <ShoppingCartIcon className="w-20 h-20 text-rose-100" />
                    <p className="text-gray-500">團購訂單還是空的，</p>
                    <p className="text-gray-500">快為大家新增美味的甜點吧！</p>
                </div>
            ) : (
                <>
                    <div className="flex bg-rose-100 p-1 rounded-lg mb-4">
                        <button onClick={() => setView('members')} className={`w-1/2 py-2 text-sm font-semibold rounded-md transition-colors ${view === 'members' ? 'bg-white text-rose-600 shadow' : 'text-gray-600'}`}>
                            依團員檢視
                        </button>
                        <button onClick={() => setView('summary')} className={`w-1/2 py-2 text-sm font-semibold rounded-md transition-colors ${view === 'summary' ? 'bg-white text-rose-600 shadow' : 'text-gray-600'}`}>
                            訂單總覽
                        </button>
                    </div>

                    <div className="max-h-[22rem] overflow-y-auto pr-2 mb-4 space-y-3">
                        {view === 'members' && members.map((member) => (
                           <MemberOrderCard
                             key={member.memberName}
                             member={member}
                             onRemoveMember={handleRemoveMember}
                             onUpdateQuantity={updateGroupItemQuantity}
                           />
                        ))}
                        {view === 'summary' && (
                            <div className="bg-rose-50/50 p-3 rounded-lg">
                                <h3 className="font-bold text-gray-800 mb-2 flex items-center"><ClipboardDocumentListIcon className="w-5 h-5 mr-1.5"/>商品總計</h3>
                                <div className="space-y-2 border-t border-rose-100 pt-2">
                                    {productSummary.map(product => (
                                        <ProductSummaryItem key={product.name} product={product} />
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                    
                    <div className="space-y-4">
                        <FreeShippingProgress subtotal={subtotal} />

                        <fieldset className="border border-rose-200 rounded-lg p-4 space-y-3">
                            <legend className="px-2 font-semibold text-gray-700 text-sm">團購主資訊</legend>
                            <div>
                                <label htmlFor="groupOrdererName" className="block text-sm font-medium text-gray-700 mb-1">姓名</label>
                                <input
                                    type="text"
                                    id="groupOrdererName"
                                    value={ordererName}
                                    onChange={e => { setOrdererName(e.target.value); setFormError(''); }}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-pink-500 focus:border-pink-500"
                                    placeholder="必填"
                                />
                            </div>
                             <div>
                                <label htmlFor="groupOrdererLine" className="block text-sm font-medium text-gray-700 mb-1">LINE ID (選填)</label>
                                <input
                                    type="text"
                                    id="groupOrdererLine"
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
    );
};

export default GroupCart;
