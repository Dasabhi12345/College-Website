import React from 'react';
import { SiteSettings } from '../types';

interface FooterProps {
    onAdminClick?: () => void;
    onTeamClick?: () => void;
    onNavigate?: (view: any) => void;
    settings?: SiteSettings;
}

const Footer: React.FC<FooterProps> = ({ onAdminClick, onTeamClick, onNavigate, settings }) => {
    
    // Fallback if settings not passed
    const quickLinks = settings?.footerQuickLinks || [];
    const socialLinks = settings?.footerSocialLinks || [];

    const handleLinkClick = (e: React.MouseEvent, label: string) => {
        if (!onNavigate) return;
        
        const slug = (label || '').toLowerCase().replace(/\s+/g, '-');
        const validSlugs = ['about-us', 'blog', 'contact-us', 'sitemap'];
        
        if (validSlugs.includes(slug)) {
            e.preventDefault();
            onNavigate(slug);
            window.scrollTo(0, 0);
        }
    };

    return (
        <footer className="bg-gray-50 py-12 border-t border-gray-200 text-gray-700">
            <div className="max-w-[1280px] w-full mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
                    <div>
                        <div className="flex items-center mb-4">
                            <div className="relative flex items-center justify-center w-8 h-8 mr-2">
                                <div className="absolute inset-0 border-2 border-orange-500 rounded-full"></div>
                                <div className="w-5 h-5 bg-black rounded-full flex items-center justify-center relative">
                                    <span className="text-orange-500 font-bold text-[10px]">a</span>
                                    <i className="fas fa-graduation-cap absolute -top-2 -right-1 text-black text-[8px] transform rotate-12"></i>
                                </div>
                            </div>
                            <div className="text-xl font-black tracking-tight leading-none"><span className="text-orange-500 uppercase">Admission</span> <span className="text-black uppercase">Dunia</span></div>
                        </div>
                        <p className="text-sm text-gray-500 mb-6 leading-relaxed">Admission Dunia is India's first online platform that brings you all the online universities at a single platform.</p>
                        <div className="flex space-x-4 text-gray-400">
                            {socialLinks.map(link => (
                                <a 
                                    key={link.id} 
                                    href={link.url} 
                                    className={`transition text-xl ${link.className || 'hover:text-orange-600'}`}
                                >
                                    {link.icon && <i className={link.icon}></i>}
                                </a>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 mb-5">Quick Links</h4>
                        <ul className="text-sm space-y-3">
                            {quickLinks.map(link => (
                                <li key={link.id}>
                                    <a 
                                        href={link.url} 
                                        onClick={(e) => handleLinkClick(e, link.label)}
                                        className="hover:text-orange-600 transition"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 mb-5">Support</h4>
                        <ul className="text-sm space-y-3">
                            <li className="flex items-start"><i className="fas fa-phone mt-1 mr-3 text-orange-500"></i> <div>1800-420-5757 <span className="text-xs text-gray-400 block">New Students</span></div></li>
                            <li className="flex items-center"><i className="fas fa-envelope mr-3 text-orange-500"></i> care@admissiondunia.com</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 mb-5">Download App</h4>
                        <p className="text-xs text-gray-500 mb-4">Get the best experience on mobile.</p>
                        <div className="flex gap-2">
                             <div className="bg-gray-800 text-white px-3 py-1.5 rounded flex items-center gap-2 cursor-pointer hover:bg-gray-700">
                                 <i className="fab fa-google-play text-xl"></i>
                                 <div className="text-xs">
                                     <div className="text-[9px] uppercase">Get it on</div>
                                     <div className="font-bold">Google Play</div>
                                 </div>
                             </div>
                             <div className="bg-gray-800 text-white px-3 py-1.5 rounded flex items-center gap-2 cursor-pointer hover:bg-gray-700">
                                <i className="fab fa-apple text-xl"></i>
                                <div className="text-xs">
                                    <div className="text-[9px] uppercase">Download on</div>
                                    <div className="font-bold">App Store</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="text-center text-xs text-gray-400 border-t border-gray-200 pt-6 flex flex-col md:flex-row justify-between items-center">
                    <span>&copy; 2025 Admission Dunia. All Rights Reserved.</span>
                    <div className="flex gap-4 mt-2 md:mt-0">
                        <button onClick={onTeamClick} className="text-gray-300 hover:text-orange-500 text-[10px] transition font-medium">Team Login</button>
                        <button onClick={onAdminClick} className="text-gray-300 hover:text-gray-500 text-[10px] transition font-medium">Admin Login</button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;