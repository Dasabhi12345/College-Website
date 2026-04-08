import React from 'react';
import { FeatureItem } from '../types';

interface FeaturesPageProps {
    features: FeatureItem[];
    onBack: () => void;
}

const FeaturesPage: React.FC<FeaturesPageProps> = ({ features, onBack }) => {
    return (
        <div className="min-h-screen bg-white pb-20">
            <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
                    <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition">
                        <i className="fas fa-arrow-left text-gray-600"></i>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900">What Makes Us Different?</h1>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 py-16 text-center">
                <h2 className="text-4xl font-black text-gray-900 mb-6 leading-tight">We're not just another <br/><span className="text-orange-500">College Portal</span></h2>
                <p className="text-gray-600 text-lg mb-16 max-w-2xl mx-auto font-medium">At Admission Dunia, we believe in empowering students with data-driven insights and personalized guidance to make the most important decision of their lives.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
                    {features.map(feature => (
                        <div key={feature.id} className="flex gap-6 group">
                            <div className={`w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 ${feature.color}`}>
                                <i className={`${feature.icon} text-2xl`}></i>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                                <p className="text-gray-500 leading-relaxed">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-24 bg-orange-50 rounded-3xl p-12 text-center border border-orange-100">
                    <h3 className="text-2xl font-bold text-orange-900 mb-4">Ready to find your perfect university?</h3>
                    <button onClick={onBack} className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-orange-200 transition-all hover:scale-105">
                        Start Comparing Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FeaturesPage;
