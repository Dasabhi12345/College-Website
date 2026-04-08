import React from 'react';
import { Coupon } from '../types';

interface CouponsPageProps {
    coupons: Coupon[];
    onBack: () => void;
}

const CouponsPage: React.FC<CouponsPageProps> = ({ coupons, onBack }) => {
    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
                    <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition">
                        <i className="fas fa-arrow-left text-gray-600"></i>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900">Exclusive Coupons</h1>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {coupons.map(coupon => (
                        <div key={coupon.id} className="bg-white rounded-2xl border-2 border-dashed border-orange-200 p-6 relative overflow-hidden group hover:border-orange-400 transition-all">
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-orange-50 rounded-full group-hover:scale-110 transition-transform"></div>
                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="bg-orange-100 text-orange-600 text-xs font-black px-3 py-1 rounded-full uppercase tracking-widest">{coupon.discount} OFF</span>
                                    <i className="fas fa-ticket-alt text-orange-300 text-2xl"></i>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">{coupon.description}</h3>
                                <div className="flex items-center justify-between mt-6 bg-gray-50 p-3 rounded-xl border border-gray-100">
                                    <code className="text-orange-600 font-black text-lg tracking-widest">{coupon.code}</code>
                                    <button 
                                        onClick={() => {
                                            navigator.clipboard.writeText(coupon.code);
                                            alert('Coupon code copied!');
                                        }}
                                        className="text-xs font-bold text-gray-400 hover:text-orange-600 uppercase tracking-wider"
                                    >
                                        Copy
                                    </button>
                                </div>
                                <p className="text-[10px] text-gray-400 mt-4 font-medium uppercase tracking-wider">Expires: {coupon.expiryDate}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CouponsPage;
