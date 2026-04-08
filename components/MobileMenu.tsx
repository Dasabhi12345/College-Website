import React from 'react';

import { SiteSettings } from '../types';

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
    onCompareClick: () => void;
    onLoginClick?: () => void;
    onNavigate: (view: any) => void;
    onUniversityClick?: (id: number) => void;
    settings?: SiteSettings;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, onCompareClick, onLoginClick, onNavigate, onUniversityClick, settings }) => {
    return (
        <div className={`fixed inset-0 z-[200] lg:hidden ${isOpen ? 'block' : 'hidden'}`}>
            {/* Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity backdrop-blur-sm" onClick={onClose}></div>
            {/* Sidebar */}
            <div className="absolute left-0 top-0 h-full w-72 bg-white shadow-xl transform transition-transform duration-300 ease-in-out flex flex-col animate-slideInLeft">
                {/* Header */}
                <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-orange-50">
                    <div className="flex items-center cursor-pointer" onClick={() => { onNavigate('home'); onClose(); }}>
                        <div className="relative flex items-center justify-center w-7 h-7 mr-2">
                            <div className="absolute inset-0 border-2 border-orange-500 rounded-full"></div>
                            <div className="w-4 h-4 bg-black rounded-full flex items-center justify-center relative">
                                <span className="text-orange-500 font-bold text-[8px]">a</span>
                                <i className="fas fa-graduation-cap absolute -top-1.5 -right-1 text-black text-[7px] transform rotate-12"></i>
                            </div>
                        </div>
                        <div className="text-base font-black tracking-tight"><span className="text-orange-500 uppercase">Admission</span> <span className="text-black uppercase">Dunia</span></div>
                    </div>
                    <button onClick={onClose} className="text-gray-500 hover:text-red-500 focus:outline-none p-2 rounded-full hover:bg-orange-100 transition">
                        <i className="fas fa-times text-xl"></i>
                    </button>
                </div>
                
                {/* Menu Links */}
                <div className="flex-1 overflow-y-auto p-4 space-y-2">
                    <button 
                        onClick={() => {
                            if(onLoginClick) onLoginClick();
                            onClose();
                        }} 
                        className="block w-full px-4 py-3 bg-orange-500 text-white rounded-lg font-medium text-center shadow-sm hover:bg-orange-600 mb-4"
                    >
                        Sign In / Register
                    </button>
                    
                    <div className="space-y-1">
                        <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Menu</p>
                        <button onClick={() => { onNavigate('home'); onClose(); }} className="w-full flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg group transition">
                            <i className="fas fa-home w-6 text-gray-400 group-hover:text-blue-600"></i>
                            <span className="font-medium">Home</span>
                        </button>
                        <button onClick={() => { onNavigate('coupons'); onClose(); }} className="w-full flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg group transition">
                            <i className="fas fa-ticket-alt w-6 text-gray-400 group-hover:text-orange-600"></i>
                            <span className="font-medium">Coupons</span>
                            <span className="ml-auto bg-red-500 text-white text-[8px] px-1.5 py-0.5 rounded font-bold uppercase">New</span>
                        </button>
                        <button onClick={() => { onNavigate('features'); onClose(); }} className="w-full flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg group transition">
                            <i className="fas fa-star w-6 text-gray-400 group-hover:text-blue-600"></i>
                            <span className="font-medium">Why Us?</span>
                        </button>
                        <button onClick={() => { onNavigate('experiments'); onClose(); }} className="w-full flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg group transition">
                            <i className="fas fa-vial w-6 text-gray-400 group-hover:text-blue-600"></i>
                            <span className="font-medium">Social Experiment</span>
                        </button>
                        <button onClick={() => { onNavigate('apps'); onClose(); }} className="w-full flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg group transition">
                            <i className="fas fa-mobile-alt w-6 text-gray-400 group-hover:text-blue-600"></i>
                            <span className="font-medium">Download App</span>
                        </button>
                        <button onClick={() => { onNavigate('youtube'); onClose(); }} className="w-full flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg group transition">
                            <i className="fab fa-youtube w-6 text-gray-400 group-hover:text-red-600"></i>
                            <span className="font-medium">Admission Dunia TV</span>
                        </button>
                        <button onClick={() => { onNavigate('all-colleges'); onClose(); }} className="w-full flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg group transition">
                            <i className="fas fa-graduation-cap w-6 text-gray-400 group-hover:text-blue-600"></i>
                            <span className="font-medium">Explore Programs</span>
                        </button>
                        <button onClick={() => { onNavigate('all-colleges'); onClose(); }} className="w-full flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg group transition">
                            <i className="fas fa-university w-6 text-gray-400 group-hover:text-blue-600"></i>
                            <span className="font-medium">Top Universities</span>
                        </button>
                        <button onClick={() => { onCompareClick(); onClose(); }} className="w-full flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg group cursor-pointer transition">
                            <i className="fas fa-bolt w-6 text-orange-500"></i>
                            <span className="font-medium text-orange-600">Compare in 2 Mins</span>
                        </button>
                        <button onClick={() => { onNavigate('all-news'); onClose(); }} className="w-full flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg group transition">
                            <i className="fas fa-newspaper w-6 text-gray-400 group-hover:text-blue-600"></i>
                            <span className="font-medium">Education News</span>
                        </button>
                        <button onClick={() => { onNavigate('mentors'); onClose(); }} className="w-full flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg group transition">
                            <i className="fas fa-user-tie w-6 text-gray-400 group-hover:text-blue-600"></i>
                            <span className="font-medium">Expert Mentors</span>
                        </button>
                    </div>

                    <div className="mt-6 pt-6 border-t border-gray-100 space-y-1">
                        <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Tools</p>
                        <button onClick={() => { onNavigate('roi-calculator'); onClose(); }} className="w-full flex items-center px-4 py-2 text-sm text-gray-600 hover:text-blue-600 transition">
                            <i className="fas fa-calculator w-6 text-center"></i>
                            ROI Calculator
                        </button>
                        <button onClick={() => { onNavigate('career-finder'); onClose(); }} className="w-full flex items-center px-4 py-2 text-sm text-gray-600 hover:text-blue-600 transition">
                            <i className="fas fa-search-location w-6 text-center"></i>
                            Career Finder
                        </button>
                        <button onClick={() => { onNavigate('education-loans'); onClose(); }} className="w-full flex items-center px-4 py-2 text-sm text-gray-600 hover:text-blue-600 transition">
                            <i className="fas fa-hand-holding-usd w-6 text-center"></i>
                            Education Loans
                        </button>
                    </div>

                    <div className="mt-6 pt-6 border-t border-gray-100 space-y-1">
                        <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Support</p>
                        <a href={`tel:${settings?.contactPhone?.replace(/[^0-9]/g, '') || '7853962953'}`} className="flex items-center px-4 py-2 text-sm text-gray-600 hover:text-blue-600 transition">
                            <i className="fas fa-phone-alt w-6 text-center"></i>
                            {settings?.contactPhone || '+91 7853962953'}
                        </a>
                        <a href="mailto:care@admissiondunia.com" className="flex items-center px-4 py-2 text-sm text-gray-600 hover:text-blue-600 transition">
                            <i className="fas fa-envelope w-6 text-center"></i>
                            care@admissiondunia.com
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MobileMenu;