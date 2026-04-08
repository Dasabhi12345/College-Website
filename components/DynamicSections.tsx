import React from 'react';
import { Coupon, FeatureItem, SocialExperimentItem, AppItem, YoutubeLinkItem, NewItem } from '../types';

interface DynamicSectionsProps {
    coupons: Coupon[];
    features: FeatureItem[];
    socialExperiments: SocialExperimentItem[];
    apps: AppItem[];
    youtubeLinks: YoutubeLinkItem[];
    newItems: NewItem[];
}

const DynamicSections: React.FC<DynamicSectionsProps> = ({
    coupons,
    features,
    socialExperiments,
    apps,
    youtubeLinks,
    newItems
}) => {
    return (
        <div className="space-y-16 py-12 bg-gray-50/30">
            {/* New Notifications / Announcements */}
            {newItems.length > 0 && (
                <section className="max-w-[1280px] mx-auto px-4">
                    <div className="bg-blue-600 rounded-2xl p-6 md:p-8 text-white shadow-xl shadow-blue-200 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
                                    <i className="fas fa-bullhorn animate-bounce"></i>
                                </div>
                                <div>
                                    <h2 className="text-xl md:text-2xl font-black tracking-tight">Latest Updates</h2>
                                    <p className="text-blue-100 text-sm font-medium">Stay informed with our newest announcements</p>
                                </div>
                            </div>
                            <div className="flex flex-wrap justify-center gap-3">
                                {newItems.map(item => (
                                    <a 
                                        key={item.id} 
                                        href={item.link} 
                                        className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl border border-white/20 transition flex items-center gap-3 group"
                                    >
                                        <span className="text-sm font-bold">{item.title}</span>
                                        {item.badge && (
                                            <span className="bg-yellow-400 text-blue-900 text-[10px] font-black px-1.5 py-0.5 rounded uppercase">{item.badge}</span>
                                        )}
                                        <i className="fas fa-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}

        </div>
    );
};

export default DynamicSections;
