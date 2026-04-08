import React, { useState } from 'react';
import { User, SiteSettings, AppNotification } from '../types';

interface HeaderProps {
    toggleMobileMenu: () => void;
    onCompareClick: () => void;
    onLoginClick?: () => void;
    user?: User | null;
    onProfileClick?: () => void;
    onLogout?: () => void;
    settings?: SiteSettings;
    onNavigate: (view: any) => void;
    onUniversityClick?: (id: number) => void;
    notifications?: AppNotification[];
}

const Header: React.FC<HeaderProps> = ({ toggleMobileMenu, onCompareClick, onLoginClick, user, onProfileClick, onLogout, settings, onNavigate, onUniversityClick, notifications = [] }) => {
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

    const sentNotifications = notifications.filter(n => n.isSent).sort((a, b) => new Date(b.scheduledTime).getTime() - new Date(a.scheduledTime).getTime());

    // Fallback defaults if settings not yet loaded (should come from App.tsx default state)
    const topLinks = settings?.headerTopLinks || [];
    const moreLinks = settings?.headerMoreLinks || [];
    const exploreColumns = settings?.exploreProgramColumns || [];
    const topUniversities = settings?.topUniversities || [];

    const isStaff = user?.role && user.role !== 'student';

    return (
        <header className="bg-white shadow-sm sticky top-0 z-[100] font-inter">
            {/* Top Utility Bar (Desktop/Large Tablet Only) */}
            <div className="hidden lg:block bg-gray-50 border-b border-gray-100">
                <div className="max-w-[1280px] w-full mx-auto px-4 h-9 flex justify-end items-center text-[10px] xl:text-[11px] font-medium text-gray-500 tracking-wide space-x-4 xl:space-x-6">
                    {topLinks.map(link => (
                        <button 
                            key={link.id} 
                            onClick={() => {
                                if (link.label === 'Coupons') onNavigate('coupons');
                                else if (link.label === 'What makes us different?') onNavigate('features');
                                else if (link.label === 'Social Experiment') onNavigate('experiments');
                                else if (link.label === 'Apps') onNavigate('apps');
                                else if (link.icon === 'fab fa-youtube') onNavigate('youtube');
                                else onNavigate('home');
                            }}
                            className={`hover:text-orange-600 flex items-center transition-colors ${link.className || ''}`}
                        >
                            {link.badge && (
                                <span className={`${link.badgeColor || 'bg-red-500'} text-white text-[8px] xl:text-[9px] px-1.5 py-[1px] rounded-sm font-bold mr-1 xl:mr-1.5 uppercase`}>
                                    {link.badge}
                                </span>
                            )}
                            {link.icon && <i className={`${link.icon} mr-1`}></i>}
                            {link.label}
                        </button>
                    ))}
                    {settings?.contactPhone && (
                        <a href={`tel:${settings.contactPhone.replace(/[^0-9]/g, '')}`} className="hover:text-orange-600 flex items-center transition-colors font-bold text-slate-700">
                            <i className="fas fa-phone-alt mr-1.5 text-orange-500"></i>
                            {settings.contactPhone}
                        </a>
                    )}
                </div>
            </div>

            {/* Main Desktop Header (Large Screens) */}
            <div className="hidden lg:flex max-w-[1280px] w-full mx-auto px-4 h-[72px] items-center justify-between">
                {/* Left: Logo & Tagline */}
                <div className="flex items-center gap-2 xl:gap-4 flex-shrink-0 cursor-pointer" onClick={() => onNavigate('home')}>
                    <div className="flex items-center gap-2 group">
                        <div className="relative flex items-center justify-center w-9 h-9 xl:w-10 xl:h-10">
                            <div className="absolute inset-0 border-[3px] border-orange-500 rounded-full"></div>
                            <div className="w-5 h-5 xl:w-6 xl:h-6 bg-black rounded-full flex items-center justify-center relative">
                                <span className="text-orange-500 font-bold text-xs xl:text-sm">a</span>
                                <i className="fas fa-graduation-cap absolute -top-2.5 xl:-top-3 -right-1 text-black text-[9px] xl:text-[10px] transform rotate-12"></i>
                            </div>
                        </div>
                        <div className="text-xl xl:text-2xl font-black tracking-tight leading-none group-hover:opacity-90 transition-opacity">
                            <span className="text-orange-500 uppercase">Admission</span> <span className="text-black uppercase">Dunia</span>
                        </div>
                    </div>
                    <div className="hidden lg:block h-6 xl:h-8 w-px bg-gray-200 mx-1 xl:mx-2"></div>
                    <div className="hidden lg:flex flex-col">
                        <span className="text-[8px] xl:text-[10px] text-gray-400 font-bold uppercase tracking-[0.05em] xl:tracking-[0.1em] leading-tight">Explore</span>
                        <span className="text-[8px] xl:text-[10px] text-gray-400 font-bold uppercase tracking-[0.05em] xl:tracking-[0.1em] leading-tight">Your Options</span>
                    </div>
                </div>

                {/* Right: Navigation & Actions */}
                <div className="flex items-center gap-2 xl:gap-6">
                    
                    {/* Nav Links Container */}
                    <nav className="flex items-center gap-2 xl:gap-5 text-[11px] xl:text-sm font-bold text-gray-600">
                        
                        {/* MEGA MENU 1: Explore Programs */}
                        <div className="relative group">
                            <button 
                                onClick={() => onNavigate('all-colleges')}
                                className="bg-orange-500 hover:bg-orange-600 text-white px-3 xl:px-5 py-2 xl:py-2.5 rounded-md transition shadow-sm hover:shadow-md flex items-center gap-1.5 xl:gap-2 mr-1 xl:mr-0"
                            >
                                Explore Programs <i className="fas fa-chevron-down text-[9px] xl:text-[10px] opacity-80 group-hover:rotate-180 transition-transform"></i>
                            </button>
                            {/* Mega Menu Dropdown */}
                            <div className="mega-menu invisible opacity-0 absolute top-full left-0 w-[550px] xl:w-[600px] bg-white shadow-xl rounded-xl border border-gray-100 p-5 xl:p-6 mt-2 transition-all duration-300 z-[100] transform translate-y-2 grid grid-cols-3 gap-4 xl:gap-6">
                                {exploreColumns.map((col) => (
                                    <div key={col.id} className="space-y-2 xl:space-y-3">
                                        <h4 className="text-[10px] xl:text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 pb-1.5 xl:pb-2">{col.title}</h4>
                                        <ul className="space-y-1.5 xl:space-y-2 text-xs xl:text-sm text-gray-600 font-medium">
                                            {col.links.map((link) => (
                                                <li key={link.id}>
                                                    <button 
                                                        onClick={() => onNavigate('all-colleges')}
                                                        className="hover:text-orange-600 hover:pl-1 transition-all block text-left w-full"
                                                    >
                                                        {link.label}
                                                    </button>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                                {/* Footer CTA */}
                                <div className="col-span-3 bg-orange-50 -m-5 xl:-m-6 mt-2 p-3 xl:p-4 flex justify-between items-center rounded-b-xl border-t border-orange-100">
                                    <span className="text-[10px] xl:text-xs font-semibold text-orange-800">Not sure what to choose?</span>
                                    <button onClick={() => onNavigate('career-finder')} className="text-[10px] xl:text-xs font-bold text-orange-600 hover:underline">Take Career Test <i className="fas fa-arrow-right ml-1"></i></button>
                                </div>
                            </div>
                        </div>

                        {/* MEGA MENU 2: Top Universities */}
                        <div className="relative group">
                            <button 
                                onClick={() => onNavigate('all-colleges')}
                                className="hover:text-orange-600 flex items-center gap-1 transition-colors py-4 focus:outline-none whitespace-nowrap"
                            >
                                Top Universities <i className="fas fa-chevron-down text-[9px] xl:text-[10px] text-gray-400 group-hover:rotate-180 transition-transform"></i>
                            </button>
                            {/* Mega Menu Dropdown */}
                            <div className="mega-menu invisible opacity-0 absolute top-full left-1/2 -translate-x-1/2 w-[350px] xl:w-[400px] bg-white shadow-xl rounded-xl border border-gray-100 p-4 xl:p-5 mt-0 transition-all duration-300 z-[100] transform translate-y-2">
                                <h4 className="text-[10px] xl:text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 pb-1.5 xl:pb-2 mb-2 xl:mb-3">Popular Universities</h4>
                                <div className="grid grid-cols-2 gap-2 xl:gap-3">
                                    {topUniversities.map((uni) => (
                                        <button 
                                            key={uni.id} 
                                            onClick={() => onUniversityClick ? onUniversityClick(uni.id) : onNavigate('all-colleges')}
                                            className="flex items-center gap-2 p-1.5 xl:p-2 hover:bg-gray-50 rounded-lg transition text-left w-full"
                                        >
                                            <div className="w-7 h-7 xl:w-8 xl:h-8 rounded bg-gray-100 flex items-center justify-center text-[10px] xl:text-xs font-bold text-gray-500">
                                                {uni.badge || uni.label.charAt(0)}
                                            </div>
                                            <span className="text-xs xl:text-sm font-medium truncate">{uni.label}</span>
                                        </button>
                                    ))}
                                </div>
                                <div className="mt-3 xl:mt-4 pt-2 xl:pt-3 border-t border-gray-100 text-center">
                                    <button onClick={() => onNavigate('all-colleges')} className="text-[10px] xl:text-xs font-bold text-orange-600 hover:underline">View All 100+ Universities</button>
                                </div>
                            </div>
                        </div>

                        {/* MEGA MENU 3: More */}
                        <div className="relative group">
                            <button className="hover:text-orange-600 flex items-center gap-1 transition-colors py-4 focus:outline-none whitespace-nowrap">
                                More <i className="fas fa-chevron-down text-[9px] xl:text-[10px] text-gray-400 group-hover:rotate-180 transition-transform"></i>
                            </button>
                             {/* Mega Menu Dropdown */}
                            <div className="mega-menu invisible opacity-0 absolute top-full right-0 w-[250px] xl:w-[300px] bg-white shadow-xl rounded-xl border border-gray-100 p-4 xl:p-5 mt-0 transition-all duration-300 z-[100] transform translate-y-2">
                                <div className="space-y-3 xl:space-y-4">
                                    <div>
                                        <h4 className="text-[10px] xl:text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Tools & Resources</h4>
                                        <ul className="space-y-1.5 xl:space-y-2 text-xs xl:text-sm text-gray-600 font-medium">
                                            {moreLinks.map(link => (
                                                <li key={link.id}>
                                                    <button 
                                                        onClick={() => {
                                                            if (link.label === 'ROI Calculator') onNavigate('roi-calculator');
                                                            else if (link.label === 'Career Finder') onNavigate('career-finder');
                                                            else if (link.label === 'Latest Blog') onNavigate('all-news');
                                                            else onNavigate('home');
                                                        }}
                                                        className="hover:text-orange-600 flex items-center gap-2 w-full text-left"
                                                    >
                                                        {link.icon && <i className={`${link.icon} text-gray-400 text-[10px] xl:text-xs`}></i>}
                                                        {link.label}
                                                    </button>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </nav>

                    {/* Compare Badge (AI) */}
                    <div className="relative group cursor-pointer flex-shrink-0" onClick={onCompareClick}>
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-red-400 to-orange-400 text-white text-[7px] xl:text-[8px] px-1.5 xl:px-2 py-0.5 rounded-full font-bold whitespace-nowrap shadow-sm z-10 border border-white flex items-center gap-1">
                            AI-Powered <span className="text-[9px] xl:text-[10px]">✨</span>
                        </div>
                        <div className="flex items-center gap-1.5 xl:gap-2 bg-white px-2 xl:px-3 py-1.5 xl:py-2 rounded border border-dashed border-orange-300 text-orange-600 text-[10px] xl:text-xs font-bold hover:bg-orange-50 transition-colors">
                            <i className="fas fa-bolt text-orange-400"></i>
                            <span className="whitespace-nowrap">Compare in 2 Mins</span>
                        </div>
                    </div>

                    {/* Auth & Search */}
                    <div className="flex items-center gap-2 xl:gap-4 pl-3 xl:pl-4 border-l border-gray-200 flex-shrink-0">
                        {/* Desktop Notifications */}
                        <div className="relative">
                            <button 
                                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                                className="text-gray-500 hover:text-orange-600 transition-colors p-1.5 xl:p-2 rounded-full hover:bg-gray-100 relative"
                            >
                                <i className="fas fa-bell text-base xl:text-lg"></i>
                                {sentNotifications.length > 0 && (
                                    <span className="absolute top-1.5 xl:top-2 right-1.5 xl:right-2 w-1.5 h-1.5 xl:w-2 xl:h-2 bg-red-500 rounded-full border border-white"></span>
                                )}
                            </button>

                            {isNotificationsOpen && (
                                <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-[110] animate-fadeIn max-h-96 overflow-y-auto">
                                    <div className="px-4 py-2 border-b border-gray-50 flex justify-between items-center">
                                        <span className="text-xs font-bold text-gray-900 uppercase tracking-wider">Notifications</span>
                                        <button onClick={() => setIsNotificationsOpen(false)} className="text-gray-400 hover:text-gray-600"><i className="fas fa-times text-xs"></i></button>
                                    </div>
                                    <div className="divide-y divide-gray-50">
                                        {sentNotifications.length > 0 ? (
                                            sentNotifications.map(n => (
                                                <div key={n.id} className="px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => { if(n.link) window.open(n.link, '_blank'); setIsNotificationsOpen(false); }}>
                                                    <div className="flex gap-3">
                                                        <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-sm ${
                                                            n.type === 'success' ? 'bg-green-100 text-green-600' :
                                                            n.type === 'warning' ? 'bg-yellow-100 text-yellow-600' :
                                                            n.type === 'error' ? 'bg-red-100 text-red-600' :
                                                            'bg-blue-100 text-blue-600'
                                                        }`}>
                                                            <i className={`fas ${
                                                                n.type === 'success' ? 'fa-check-circle' :
                                                                n.type === 'warning' ? 'fa-exclamation-triangle' :
                                                                n.type === 'error' ? 'fa-times-circle' :
                                                                'fa-info-circle'
                                                            }`}></i>
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-bold text-gray-900 leading-tight">{n.title}</p>
                                                            <p className="text-xs text-gray-500 mt-1 line-clamp-2">{n.message}</p>
                                                            <p className="text-[10px] text-gray-400 mt-1.5 flex items-center gap-1">
                                                                <i className="far fa-clock"></i>
                                                                {new Date(n.scheduledTime).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="px-4 py-10 text-center">
                                                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3">
                                                    <i className="fas fa-bell-slash text-gray-200 text-xl"></i>
                                                </div>
                                                <p className="text-sm text-gray-400 font-medium">No notifications yet</p>
                                                <p className="text-xs text-gray-300 mt-1">We'll notify you when something happens</p>
                                            </div>
                                        )}
                                    </div>
                                    {sentNotifications.length > 0 && (
                                        <div className="px-4 py-2 border-t border-gray-50 text-center">
                                            <button className="text-[10px] font-bold text-orange-600 hover:underline uppercase tracking-wider">Mark all as read</button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {user ? (
                            <div className="relative">
                                <button 
                                    onClick={() => { setIsNotificationsOpen(false); setIsProfileOpen(!isProfileOpen); }}
                                    className="flex items-center gap-1.5 xl:gap-2 text-xs xl:text-sm font-bold text-gray-700 hover:text-orange-600 transition-colors focus:outline-none"
                                >
                                    <img src={user.avatar || null} alt={user.name} className="w-7 h-7 xl:w-8 xl:h-8 rounded-full border border-gray-200" />
                                    <span className="max-w-[80px] xl:max-w-[100px] truncate">{user.name.split(' ')[0]}</span>
                                    <i className="fas fa-chevron-down text-[10px] text-gray-400"></i>
                                </button>
                                
                                {isProfileOpen && (
                                    <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-[100] animate-fadeIn">
                                        <div className="px-4 py-3 border-b border-gray-50">
                                            <p className="text-xs text-gray-500">Signed in as</p>
                                            <p className="text-sm font-bold text-gray-900 truncate">{user.email}</p>
                                        </div>
                                        <button 
                                            onClick={() => {
                                                setIsProfileOpen(false);
                                                if(onProfileClick) onProfileClick();
                                            }}
                                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600"
                                        >
                                            <i className={`fas ${isStaff ? 'fa-tachometer-alt' : 'fa-user-circle'} mr-2`}></i> 
                                            {isStaff ? 'Dashboard' : 'My Profile'}
                                        </button>
                                        <button 
                                            onClick={() => {
                                                setIsProfileOpen(false);
                                                if(onLogout) onLogout();
                                            }}
                                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                                        >
                                            <i className="fas fa-sign-out-alt mr-2"></i> Sign out
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex items-center gap-2 xl:gap-3">
                                <button onClick={onLoginClick} className="text-xs xl:text-sm font-bold text-gray-700 hover:text-orange-600 transition-colors whitespace-nowrap">Sign in</button>
                            </div>
                        )}
                        <button onClick={() => onNavigate('search')} className="text-gray-500 hover:text-orange-600 transition-colors p-1.5 xl:p-2 rounded-full hover:bg-gray-100 flex-shrink-0">
                            <i className="fas fa-search text-base xl:text-lg"></i>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile/Tablet Header (Visible below LG) */}
            <div className="lg:hidden flex items-center justify-between px-4 h-16 bg-white border-b border-gray-100 relative z-50">
                <div className="flex items-center gap-2 overflow-hidden">
                    {/* Hamburger Button */}
                    <button onClick={toggleMobileMenu} className="text-gray-700 text-xl focus:outline-none p-1 active:scale-95 transition-transform hover:text-orange-600 flex-shrink-0">
                        <i className="fas fa-bars"></i>
                    </button>
                    {/* Logo */}
                    <div className="flex items-center cursor-pointer overflow-hidden" onClick={() => onNavigate('home')}>
                        <div className="relative flex items-center justify-center w-7 h-7 mr-1.5 flex-shrink-0">
                            <div className="absolute inset-0 border-2 border-orange-500 rounded-full"></div>
                            <div className="w-4 h-4 bg-black rounded-full flex items-center justify-center relative">
                                <span className="text-orange-500 font-bold text-[8px]">a</span>
                                <i className="fas fa-graduation-cap absolute -top-1.5 -right-1 text-black text-[7px] transform rotate-12"></i>
                            </div>
                        </div>
                        <span className="text-base font-black tracking-tight whitespace-nowrap"><span className="text-orange-500 uppercase">Admission</span> <span className="text-black uppercase">Dunia</span></span>
                    </div>
                </div>
                
                <div className="flex items-center gap-2 flex-shrink-0">
                     <div className="relative">
                        <button 
                            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                            className="text-gray-500 text-lg p-2 rounded-full hover:bg-gray-100 relative"
                        >
                            <i className="fas fa-bell"></i>
                            {sentNotifications.length > 0 && (
                                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                            )}
                        </button>

                        {isNotificationsOpen && (
                            <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-[110] animate-fadeIn max-h-96 overflow-y-auto">
                                <div className="px-4 py-2 border-b border-gray-50 flex justify-between items-center">
                                    <span className="text-xs font-bold text-gray-900 uppercase tracking-wider">Notifications</span>
                                    <button onClick={() => setIsNotificationsOpen(false)} className="text-gray-400 hover:text-gray-600"><i className="fas fa-times text-xs"></i></button>
                                </div>
                                <div className="divide-y divide-gray-50">
                                    {sentNotifications.length > 0 ? (
                                        sentNotifications.map(n => (
                                            <div key={n.id} className="px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => { if(n.link) window.open(n.link, '_blank'); setIsNotificationsOpen(false); }}>
                                                <div className="flex gap-3">
                                                    <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs ${
                                                        n.type === 'success' ? 'bg-green-100 text-green-600' :
                                                        n.type === 'warning' ? 'bg-yellow-100 text-yellow-600' :
                                                        n.type === 'error' ? 'bg-red-100 text-red-600' :
                                                        'bg-blue-100 text-blue-600'
                                                    }`}>
                                                        <i className={`fas ${
                                                            n.type === 'success' ? 'fa-check-circle' :
                                                            n.type === 'warning' ? 'fa-exclamation-triangle' :
                                                            n.type === 'error' ? 'fa-times-circle' :
                                                            'fa-info-circle'
                                                        }`}></i>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-gray-900 leading-tight">{n.title}</p>
                                                        <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{n.message}</p>
                                                        <p className="text-[10px] text-gray-400 mt-1">{new Date(n.scheduledTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="px-4 py-8 text-center">
                                            <i className="fas fa-bell-slash text-gray-200 text-3xl mb-2"></i>
                                            <p className="text-xs text-gray-400 font-medium">No notifications yet</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                    {user ? (
                         <div onClick={() => { if(onProfileClick) onProfileClick(); }} className="cursor-pointer">
                            <img src={user.avatar || null} alt={user.name} className="w-8 h-8 rounded-full border border-gray-200" />
                        </div>
                    ) : (
                        <button onClick={onLoginClick} className="bg-orange-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-full hover:bg-orange-700 transition shadow-sm whitespace-nowrap">
                            Sign In
                        </button>
                    )}
                </div>
            </div>
            
            {/* Mobile/Tablet Search Bar (Sticky below header, Visible below LG) */}
            <div className="lg:hidden bg-white px-4 pb-3 pt-2 shadow-sm border-b border-gray-50 z-40 relative">
                <div 
                    className="relative cursor-pointer"
                    onClick={() => onNavigate('search')}
                >
                    <div className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 text-sm text-gray-400 flex items-center shadow-inner">
                        Search for universities, courses...
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;