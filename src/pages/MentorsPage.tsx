import React, { useEffect, useState } from 'react';
import { Mentor } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface MentorsPageProps {
    onBack: () => void;
    onMentorClick: (id: string | number) => void;
    mentors: Mentor[];
}

const MentorsPage: React.FC<MentorsPageProps> = ({ onBack, onMentorClick, mentors }) => {
    const [searchQuery, setSearchQuery] = useState('');
    
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const filteredMentors = (mentors || []).filter(m => 
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (m.expertise && m.expertise.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div className="bg-white min-h-screen pb-24 font-inter selection:bg-blue-100">
            {/* Dynamic Hero Section */}
            <div className="relative bg-slate-900 pt-12 pb-24 md:pt-20 md:pb-32 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                
                <div className="max-w-[1200px] mx-auto px-4 md:px-6 relative z-10">
                    <button 
                        onClick={onBack} 
                        className="mb-6 md:mb-8 w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-all border border-white/10"
                    >
                        <i className="fas fa-arrow-left"></i>
                    </button>
                    
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center md:text-left max-w-3xl"
                    >
                        <div className="inline-block px-3 py-1 rounded-lg bg-blue-500/20 border border-blue-400/30 text-blue-200 text-[10px] font-bold uppercase tracking-wider mb-4 md:mb-6">
                            Expert Guidance
                        </div>
                        <h1 className="text-3xl md:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight tracking-tight">
                            Meet Your <span className="text-blue-400">Success Partners</span>
                        </h1>
                        <p className="text-slate-300 text-base md:text-xl font-medium leading-relaxed mb-8 md:mb-10">
                            Get personalized career guidance from our team of experienced mentors. We have helped over 1 Lakh students find their dream university.
                        </p>
                        
                        {/* Search Bar */}
                        <div className="relative max-w-xl mx-auto md:mx-0">
                            <div className="flex items-center bg-white rounded-xl p-1.5 shadow-2xl">
                                <i className="fas fa-search text-gray-400 ml-3"></i>
                                <input 
                                    type="text" 
                                    placeholder="Search by name, role or expertise..." 
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-transparent border-none focus:ring-0 text-gray-900 font-semibold px-3 py-2 text-sm placeholder:text-gray-400"
                                />
                                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-blue-700 transition-colors">
                                    Search
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Mentors Grid */}
            <div className="max-w-[1200px] mx-auto px-4 md:px-6 -mt-10 md:-mt-16 relative z-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    <AnimatePresence mode="popLayout">
                        {filteredMentors.map((mentor, idx) => (
                            <motion.div 
                                layout
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ delay: idx * 0.05, type: "spring", damping: 20 }}
                                key={mentor.id} 
                                onClick={() => onMentorClick(mentor.id)}
                                className="group bg-white rounded-[32px] p-6 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 cursor-pointer relative overflow-hidden"
                            >
                                {/* Card Background Decoration */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700 opacity-50"></div>
                                
                                 <div className="relative z-10 flex flex-col items-center text-center">
                                    <div className="relative mb-4">
                                        <img 
                                            src={mentor.image || `https://ui-avatars.com/api/?name=${mentor.name}`} 
                                            alt={mentor.name} 
                                            className="w-24 h-24 rounded-2xl object-cover border-4 border-gray-50 group-hover:border-blue-50 transition-colors shadow-sm" 
                                        />
                                        <div className="absolute -bottom-1 -right-1 bg-green-500 w-5 h-5 rounded-full border-4 border-white"></div>
                                    </div>
                                    
                                    <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">{mentor.name}</h3>
                                    <p className="text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-3">{mentor.role}</p>
                                    
                                    <div className="flex items-center gap-1 mb-4">
                                        <i className="fas fa-star text-yellow-400 text-[10px]"></i>
                                        <span className="text-[10px] font-bold text-gray-600">{mentor.rating}</span>
                                    </div>
                                    
                                    <div className="grid grid-cols-2 gap-4 w-full mb-6 border-t border-gray-50 pt-4">
                                        <div className="text-left">
                                            <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Experience</div>
                                            <div className="text-xs font-bold text-gray-900">{mentor.experience}</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Education</div>
                                            <div className="text-xs font-bold text-gray-900 truncate">{mentor.education.split(' ')[0]}</div>
                                        </div>
                                    </div>
                                    
                                    <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-colors text-xs">
                                        Book Free Call
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
                
                {filteredMentors.length === 0 && (
                    <div className="text-center py-20 bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200">
                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <i className="fas fa-search text-3xl text-gray-300"></i>
                        </div>
                        <h3 className="text-xl font-black text-gray-900 mb-2">No mentors found</h3>
                        <p className="text-gray-500 font-medium">Try adjusting your search or filters</p>
                        <button 
                            onClick={() => setSearchQuery('')}
                            className="mt-6 text-blue-600 font-black text-xs uppercase tracking-widest hover:underline"
                        >
                            Clear Search
                        </button>
                    </div>
                )}
            </div>
            
            {/* Trust Section */}
            <div className="max-w-[1280px] mx-auto px-4 py-24">
                <div className="bg-blue-50 rounded-[48px] p-8 md:p-16 flex flex-col md:flex-row items-center gap-12">
                    <div className="flex-1">
                        <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
                            Why students <span className="text-blue-600">trust</span> our mentors?
                        </h2>
                        <div className="space-y-6">
                            {[
                                { icon: 'fa-shield-alt', title: 'Verified Experts', desc: 'All our mentors go through a rigorous verification process.' },
                                { icon: 'fa-clock', title: '24/7 Support', desc: 'Get your queries resolved anytime with our dedicated team.' },
                                { icon: 'fa-hand-holding-heart', title: 'Unbiased Advice', desc: 'Our mentors prioritize your career goals above everything else.' }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-blue-600 shadow-sm shrink-0">
                                        <i className={`fas ${item.icon}`}></i>
                                    </div>
                                    <div>
                                        <h4 className="font-black text-gray-900 text-lg mb-1">{item.title}</h4>
                                        <p className="text-gray-500 font-medium text-sm">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="flex-1 relative">
                        <div className="absolute -inset-4 bg-blue-200/50 rounded-[40px] blur-2xl"></div>
                        <img 
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000" 
                            className="relative rounded-[40px] shadow-2xl"
                            alt="Students collaborating"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MentorsPage;