import React from 'react';

interface FeaturesSectionProps {
    onFeatureClick?: (feature: string) => void;
}

const FeaturesSection: React.FC<FeaturesSectionProps> = ({ onFeatureClick }) => {
    const features = [
        { title: "Job Portal", icon: "fa-briefcase", id: 'job-portal' },
        { title: "Internship Portal", icon: "fa-user-graduate", id: 'internship-portal' },
        { title: "Virtual Expo", icon: "fa-video", id: 'virtual-expo' },
        { title: "Career Finder", icon: "fa-search-location", id: 'career-finder' },
        { title: "Education Loans", icon: "fa-hand-holding-usd", id: 'education-loans' },
        { title: "ROI Calculator", icon: "fa-calculator", id: 'roi-calculator' },
        { title: "Post Admission", icon: "fa-headset", id: 'post-admission' },
        { title: "Verify University", icon: "fa-university", id: 'verify-university' },
    ];

    return (
        <section className="bg-white py-12 border-t border-gray-100">
            <div className="max-w-[1280px] w-full mx-auto px-4">
                <h2 className="text-2xl font-bold text-center mb-10 text-gray-900">Platform That Supports You End-to-End</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-y-8 gap-x-4 md:gap-x-8">
                    {features.map((feature, idx) => (
                        <div 
                            key={idx} 
                            onClick={() => onFeatureClick && onFeatureClick(feature.id)}
                            className="flex flex-col items-center text-center group cursor-pointer p-2 rounded-xl hover:bg-orange-50/50 transition duration-300"
                        >
                            <div className="w-14 h-14 md:w-16 md:h-16 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 text-xl md:text-2xl mb-3 group-hover:bg-orange-600 group-hover:text-white transition duration-300 shadow-sm">
                                <i className={`fas ${feature.icon}`}></i>
                            </div>
                            <h3 className="font-bold text-gray-800 text-sm md:text-base group-hover:text-orange-600 transition leading-tight">{feature.title}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;