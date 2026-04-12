import React, { useRef, useState } from 'react';
import { Mentor } from '../types';
import { motion } from 'motion/react';

interface MentorsSectionProps {
    onViewAll: () => void;
    onMentorClick: (id: string | number) => void;
    mentors: Mentor[];
}

const MentorsSection: React.FC<MentorsSectionProps> = ({ onViewAll, onMentorClick, mentors }) => {
    // Show only the first 6 mentors in the slider section
    const displayMentors = (mentors || []).slice(0, 6);
    
    const scrollRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);

    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        setStartX(e.pageX - (scrollRef.current?.offsetLeft || 0));
        setScrollLeft(scrollRef.current?.scrollLeft || 0);
    };

    const handleMouseLeave = () => {
        setIsDragging(false);
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - (scrollRef.current?.offsetLeft || 0);
        const walk = (x - startX) * 2;
        if (scrollRef.current) {
            scrollRef.current.scrollLeft = scrollLeft - walk;
        }
    };

    return (
        <section className="bg-slate-900 py-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="max-w-[1200px] mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 gap-6">
                    <div className="text-center md:text-left max-w-2xl">
                        <div className="text-blue-400 font-bold text-sm uppercase tracking-wider mb-2">Expert Guidance</div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Connect with our <span className="text-blue-400">Expert Mentors</span>
                        </h2>
                        <p className="text-slate-400 text-lg">Get personalized advice from professionals with years of experience.</p>
                    </div>
                    <button 
                        onClick={onViewAll} 
                        className="text-blue-400 font-bold hover:text-blue-300 transition-colors flex items-center gap-2 group"
                    >
                        View All Mentors 
                        <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                    </button>
                </div>

                <div 
                    ref={scrollRef}
                    className={`flex overflow-x-auto gap-6 pb-8 no-scrollbar ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
                    onMouseDown={handleMouseDown}
                    onMouseLeave={handleMouseLeave}
                    onMouseUp={handleMouseUp}
                    onMouseMove={handleMouseMove}
                >
                    {displayMentors.map((mentor) => (
                        <div 
                            key={mentor.id} 
                            onClick={() => onMentorClick(mentor.id)}
                            className="min-w-[280px] bg-white/5 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center text-center border border-white/10 hover:border-blue-500/50 hover:bg-white/10 transition-all duration-300 group flex-shrink-0 select-none cursor-pointer"
                        >
                            <div className="relative mb-6">
                                <img 
                                    src={mentor.image || `https://ui-avatars.com/api/?name=${mentor.name}`} 
                                    alt={mentor.name} 
                                    className="w-24 h-24 rounded-2xl object-cover border-4 border-white/10 group-hover:border-blue-400/50 transition-colors" 
                                />
                                <div className="absolute -bottom-1 -right-1 bg-green-500 w-5 h-5 rounded-full border-4 border-slate-900"></div>
                            </div>

                            <h3 className="font-bold text-lg text-white mb-1">{mentor.name}</h3>
                            <div className="flex items-center gap-1 mb-4">
                                <i className="fas fa-star text-yellow-400 text-xs"></i>
                                <span className="text-xs font-bold text-slate-300">{mentor.rating}</span>
                            </div>
                            
                            <p className="text-blue-400 text-xs font-bold uppercase tracking-wider mb-1">{mentor.role}</p>
                            <p className="text-slate-400 text-xs font-medium mb-6">{mentor.experience} Experience</p>
                            
                            <button className="bg-blue-600 text-white font-bold py-3 rounded-xl w-full hover:bg-blue-700 transition-colors text-sm shadow-lg shadow-blue-900/20">
                                Consult Now
                            </button>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center gap-2 mt-4 md:hidden">
                    {displayMentors.map((_, i) => (
                        <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-blue-400 w-4' : 'bg-slate-700'}`}></div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MentorsSection;