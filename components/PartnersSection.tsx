import React from 'react';

import { SiteSettings } from '../types';

interface PartnersSectionProps {
    onUniversityClick: () => void;
    settings?: SiteSettings;
}

const PartnersSection: React.FC<PartnersSectionProps> = ({ onUniversityClick, settings }) => {
    const partners = settings?.partners || [
        { name: "Amity" }, { name: "Jain" }, { name: "Manipal" }, { name: "Chandigarh" }, { name: "NMIMS" }, { name: "LPU" }
    ];

    return (
        <section className="py-16 bg-white">
            <div className="max-w-[1280px] w-full mx-auto px-4">
                <h2 className="text-2xl font-bold text-center mb-8 text-gray-800">Explore over 100 online universities</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
                    {partners.map((partner, i) => (
                        <div 
                            key={i} 
                            onClick={onUniversityClick}
                            className="flex items-center justify-center h-20 border border-gray-200 rounded-lg hover:shadow-md hover:border-blue-200 transition bg-white cursor-pointer"
                        >
                            {partner.logo ? (
                                <img src={partner.logo} alt={partner.name} className="max-h-12 max-w-[80%]" />
                            ) : (
                                <span className="font-bold text-gray-400">{partner.name}</span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PartnersSection;