
import React from 'react';
import { InformationCircleIcon } from './icons';

const Announcement: React.FC = () => {
  return (
    <section className="bg-white rounded-2xl shadow-xl p-6 mb-8 border-t-4 border-pink-300">
      <h2 className="text-2xl font-bold text-gray-800 flex items-center mb-4">
        <InformationCircleIcon className="w-7 h-7 mr-3 text-pink-500" />
        店家公告
      </h2>
      <div className="space-y-4 text-gray-700">
        <div>
            <p className="font-semibold text-lg text-rose-800">✨ 2025/12/31前網路訂購，可以以原價8折購買</p>
            <p>下單滿3000 免運</p>
            <p>“未滿三千 運費200“(❁´◡`❁)</p>
        </div>
        <div className="border-t border-rose-100 my-4"></div>
        <div>
            <h3 className="font-semibold text-lg mb-2 text-rose-800">✨ 訂購方式：</h3>
            <ol className="list-decimal list-inside space-y-3 pl-2">
                <li>選擇要訂購品項與數量/多人可用團購主模式</li>
                <li>
                    轉帳匯款至
                    <div className="mt-1 p-3 bg-rose-50 rounded-md border border-rose-200 text-sm">
                        <p><strong>銀行：</strong> 合庫銀行 大安分行</p>
                        <p><strong>帳號：</strong> 0760898000367</p>
                        <p><strong>戶名：</strong> 貿邦股份有限公司</p>
                    </div>
                </li>
                <li>到LINE@告知小編「已下單」並上傳轉帳匯款截圖</li>
            </ol>
        </div>
        <p className="text-center font-semibold text-rose-600 pt-4 border-t border-rose-100 mt-6">
            我們將在接到訂單確認匯款後告知您到貨日期!!
        </p>
      </div>
    </section>
  );
};

export default Announcement;
