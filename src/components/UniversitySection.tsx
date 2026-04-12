import React, { useRef, useState } from 'react';
import { University, UserActivity } from '../types';

interface UniversitySectionProps {
    universities: University[];
    onCompareClick: () => void;
    onUniversityClick: (id: string | number) => void;
    onViewAll: () => void;
    onAction: (type: UserActivity['type'], title: string, details?: string) => void;
}

const UniversitySection: React.FC<UniversitySectionProps> = ({ universities, onCompareClick, onUniversityClick, onViewAll, onAction }) => {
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

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const scrollAmount = 320;
            scrollRef.current.scrollBy({ 
                left: direction === 'left' ? -scrollAmount : scrollAmount, 
                behavior: 'smooth' 
            });
        }
    };

    // Filter mainly featured or just take top 5
    const displayUniversities = universities.filter(u => u.featured).slice(0, 5);

    return (
        <section className="bg-gray-50 py-10">
            <div className="max-w-[1280px] w-full mx-auto px-4 relative group">
                <div className="flex justify-between items-end mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Featured Universities</h2>
                    <button onClick={onViewAll} className="text-orange-600 text-sm font-bold hover:underline hidden md:block">View All 100+ Universities</button>
                </div>
                
                <div 
                    ref={scrollRef} 
                    className={`flex overflow-x-auto gap-6 pb-6 no-scrollbar ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
                    onMouseDown={handleMouseDown}
                    onMouseLeave={handleMouseLeave}
                    onMouseUp={handleMouseUp}
                    onMouseMove={handleMouseMove}
                >
                    {displayUniversities.map((uni) => (
                        <div key={uni.id} className="min-w-[300px] bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition flex-shrink-0 select-none flex flex-col h-full">
                            <div className="h-44 relative group cursor-pointer" onClick={() => onUniversityClick(uni.id)}>
                                <img src={uni.imageUrl || null} className="w-full h-full object-cover transition duration-500 group-hover:scale-105 pointer-events-none" alt={uni.name} />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                                <div className="absolute top-3 right-3 bg-gray-900/90 text-white text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1 backdrop-blur-md border border-white/10">
                                    <span className="bg-orange-600 text-white rounded-full w-4 h-4 flex items-center justify-center text-[7px]">AD</span> {uni.cvScore}/10
                                </div>
                                <div className="absolute bottom-4 left-4 right-4 flex items-end gap-3">
                                    <div className="w-14 h-14 bg-white rounded-full p-1 flex-shrink-0 shadow-lg flex items-center justify-center">
                                        {uni.logoUrl ? (
                                            <img src={uni.logoUrl || null} className="w-full h-full rounded-full object-contain pointer-events-none" alt="logo" />
                                        ) : (
                                            <span className={`font-bold ${uni.color} text-xs`}>{uni.shortName}</span>
                                        )}
                                    </div>
                                    <div className="text-white mb-0.5">
                                        <h3 className="font-bold text-sm leading-tight mb-0.5">{uni.fullTitle}</h3>
                                        <p className="text--[10px] font-medium text-gray-300">{uni.location} | {uni.accreditation}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4 flex-1 flex flex-col">
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <h4 className="font-bold text-gray-900 text-sm">{uni.course}</h4>
                                        <div className="text-orange-600 font-bold text-sm mt-0.5">{uni.fees} <span className="text-gray-500 font-normal text-xs">Total Fees</span></div>
                                    </div>
                                    <div className="text-right">
                                        <div className="flex items-center justify-end text-orange-500 text-sm font-bold gap-1">
                                            {uni.rating}/5 <i className="fas fa-star text-xs"></i>
                                        </div>
                                        <div className="text-[10px] text-gray-500 font-medium">{uni.reviews} reviews</div>
                                    </div>
                                </div>
                                <div className="text-[11px] text-gray-500 border-b border-gray-100 pb-3 mb-3 font-medium">Ranked High in Approvals</div>
                                <div className="space-y-2.5 mt-auto">
                                    <button onClick={() => onUniversityClick(uni.id)} className="w-full flex justify-between items-center text-xs font-bold text-gray-700 hover:text-orange-600 transition group">
                                        View All Courses and fees <i className="fas fa-chevron-right text-[10px] text-gray-400 group-hover:text-orange-600"></i>
                                    </button>
                                    <div className="h-px bg-gray-100"></div>
                                    <button 
                                        onClick={() => onAction('brochure', `Downloaded ${uni.shortName} Brochure`, 'Home Page Download')}
                                        className="w-full flex justify-between items-center text-xs font-bold text-gray-700 hover:text-orange-600 transition group"
                                    >
                                        Download Brochure <i className="fas fa-chevron-right text-[10px] text-gray-400 group-hover:text-orange-600"></i>
                                    </button>
                                    <div className="h-px bg-gray-100"></div>
                                    <button onClick={onCompareClick} className="w-full flex justify-between items-center text-xs font-bold text-gray-700 hover:text-orange-600 transition group">
                                        Compare <i className="fas fa-chevron-right text-[10px] text-gray-400 group-hover:text-orange-600"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Left/Right Buttons */}
                <button onClick={() => scroll('left')} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white text-gray-800 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all opacity-0 group-hover:opacity-100 z-20 hover:bg-gray-100 hidden md:flex">
                    <i className="fas fa-chevron-left"></i>
                </button>
                <button onClick={() => scroll('right')} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white text-gray-800 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all opacity-0 group-hover:opacity-100 z-20 hover:bg-gray-100 hidden md:flex">
                    <i className="fas fa-chevron-right"></i>
                </button>

                <div className="mt-6 text-center md:hidden">
                    <button onClick={onViewAll} className="bg-white text-orange-600 font-bold text-sm px-6 py-2 rounded-full shadow-sm border border-orange-200 hover:bg-orange-50 transition">
                        VIEW ALL <i className="fas fa-chevron-right text-xs ml-1"></i>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default UniversitySection;