import React from 'react';
import { SocialExperimentItem } from '../types';

interface ExperimentsPageProps {
    experiments: SocialExperimentItem[];
    onBack: () => void;
}

const ExperimentsPage: React.FC<ExperimentsPageProps> = ({ experiments, onBack }) => {
    return (
        <div className="min-h-screen bg-black text-white pb-20">
            <div className="bg-black/80 backdrop-blur-md border-b border-white/10 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
                    <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-full transition">
                        <i className="fas fa-arrow-left text-white"></i>
                    </button>
                    <h1 className="text-xl font-bold">Social Experiments</h1>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="mb-12">
                    <h2 className="text-5xl font-black mb-4 tracking-tight">REAL STORIES. <br/><span className="text-orange-500">REAL IMPACT.</span></h2>
                    <p className="text-gray-400 max-w-2xl text-lg">We go on ground to uncover the truth about campus life, placements, and student struggles. Watch our latest social experiments.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {experiments.map(exp => (
                        <div key={exp.id} className="group cursor-pointer">
                            <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 border border-white/10">
                                <img src={exp.thumbnail || null} alt={exp.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center shadow-2xl">
                                        <i className="fas fa-play ml-1 text-xl"></i>
                                    </div>
                                </div>
                                <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest border border-white/10">
                                    {exp.views} Views
                                </div>
                            </div>
                            <h3 className="text-lg font-bold group-hover:text-orange-400 transition-colors line-clamp-2">{exp.title}</h3>
                            <p className="text-sm text-gray-500 mt-2 font-medium">{exp.date}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ExperimentsPage;
