import React, { useState } from 'react';

import { SiteSettings } from '../types';

interface BottomNavProps {
    onNavigate: (view: any) => void;
    activeView: string;
    siteSettings?: SiteSettings;
}

const BottomNav: React.FC<BottomNavProps> = ({ onNavigate, activeView, siteSettings }) => {
    const navItems = siteSettings?.bottomNavLinks || [
        { id: 1, label: 'Home', icon: 'fa-home', url: 'home' },
        { id: 2, label: 'Search', icon: 'fa-search', url: 'all-colleges' },
        { id: 3, label: 'Call Us', icon: 'fa-phone-alt', url: 'call', badge: 'FREE', badgeColor: 'bg-green-500' },
        { id: 4, label: 'Compare', icon: 'fa-bolt', url: 'compare' },
        { id: 5, label: 'Profile', icon: 'fa-user', url: 'user-profile' },
    ];

    return (
        <nav className="lg:hidden fixed bottom-0 w-full bg-white border-t border-gray-200 z-[100] shadow-[0_-4px_20px_rgba(0,0,0,0.05)] pb-safe">
            <div className={`grid grid-cols-${navItems.length} h-16`}>
                {navItems.map((item) => (
                    <button 
                        key={item.id}
                        onClick={() => {
                            if (item.url === 'call') {
                                window.location.href = `tel:${siteSettings?.contactPhone?.replace(/[^0-9]/g, '') || '7853962953'}`;
                            } else {
                                onNavigate(item.url);
                            }
                        }}
                        className={`nav-item flex flex-col items-center justify-center w-full relative group ${activeView === item.url ? 'text-orange-600' : 'text-gray-400 hover:text-orange-600'} ${item.url === 'call' ? 'text-green-600 hover:text-green-700' : ''}`}
                    >
                        {item.badge && (
                            <div className={`absolute -top-2 ${item.url === 'call' ? 'bg-green-500 animate-pulse' : (item.badgeColor || 'bg-red-500')} text-white text-[8px] px-1.5 py-0.5 rounded-sm font-bold shadow-sm`}>{item.badge}</div>
                        )}
                        <i className={`fas ${item.icon} text-lg mb-1 transition ${activeView === item.url ? '' : 'hover:scale-110'} ${item.url === 'call' ? 'animate-bounce' : ''}`}></i>
                        <span className="text-[10px] font-medium mt-1">{item.label}</span>
                        {activeView === item.url && (
                            <div className="absolute bottom-1 w-1 h-1 bg-orange-600 rounded-full"></div>
                        )}
                    </button>
                ))}
            </div>
        </nav>
    );
};

export default BottomNav;
