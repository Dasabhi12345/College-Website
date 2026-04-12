import React, { useRef, useState } from 'react';
import { NewsItem } from '../types';

interface NewsSectionProps {
    newsItems: NewsItem[];
    onViewAll: () => void;
    onNewsClick: (id: string | number) => void;
}

const NewsSection: React.FC<NewsSectionProps> = ({ newsItems, onViewAll, onNewsClick }) => {
    const scrollRef = useRef<HTMLDivElement>(null);

    // Scroll logic state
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
            const scrollAmount = 300;
            scrollRef.current.scrollBy({ 
                left: direction === 'left' ? -scrollAmount : scrollAmount, 
                behavior: 'smooth' 
            });
        }
    };

    return (
        <section className="bg-gray-50 py-16 border-t border-gray-200">
            <div className="max-w-[1280px] w-full mx-auto px-4">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Find Us in The News!</h2>
                        <p className="text-sm text-gray-500 mt-1">We've been in the news. 200+ Mentions!</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button onClick={onViewAll} className="text-orange-600 text-sm font-bold hover:underline hidden md:block">
                            View All News
                        </button>
                        <div className="flex space-x-2">
                            <button onClick={() => scroll('left')} className="w-8 h-8 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-100 text-gray-500 transition shadow-sm active:scale-95">
                                <i className="fas fa-chevron-left text-xs"></i>
                            </button>
                            <button onClick={() => scroll('right')} className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition shadow-md active:scale-95">
                                <i className="fas fa-chevron-right text-xs"></i>
                            </button>
                        </div>
                    </div>
                </div>

                <div 
                    ref={scrollRef} 
                    className={`flex overflow-x-auto gap-6 pb-6 md:flex md:overflow-x-auto no-scrollbar ${isDragging ? 'cursor-grabbing' : 'cursor-grab'} select-none`}
                    onMouseDown={handleMouseDown}
                    onMouseLeave={handleMouseLeave}
                    onMouseUp={handleMouseUp}
                    onMouseMove={handleMouseMove}
                >
                    {newsItems.map((news) => (
                        <div key={news.id} className="min-w-[280px] w-[280px] flex-shrink-0 bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition flex flex-col h-full group">
                            <div className="h-40 bg-gray-100 relative cursor-pointer" onClick={() => onNewsClick(news.id)}>
                                <img src={news.image || null} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                                <div className="absolute top-4 left-4 bg-white px-2 py-1 rounded shadow-sm z-10">
                                    {news.sourceLogo ? (
                                        <img src={news.sourceLogo || null} alt={news.source} className="h-4 object-contain pointer-events-none" />
                                    ) : (
                                        <span className={`${news.sourceColor || 'text-gray-800'} font-bold text-xs`}>{news.source}</span>
                                    )}
                                </div>
                            </div>
                            <div className="p-5 flex-1 flex flex-col">
                                <h3 
                                    className="font-bold text-gray-900 text-lg mb-2 leading-tight cursor-pointer hover:text-orange-600 transition"
                                    onClick={() => onNewsClick(news.id)}
                                >
                                    {news.title}
                                </h3>
                                <p className="text-sm text-gray-500 mb-4 flex-1 line-clamp-3" dangerouslySetInnerHTML={{ __html: news.desc }} />
                                <button 
                                    onClick={() => onNewsClick(news.id)} 
                                    className="text-orange-600 font-semibold text-sm hover:underline mt-auto flex items-center w-fit"
                                >
                                    Read More <i className="fas fa-chevron-right text-xs ml-1"></i>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="mt-8 pt-8 border-t border-gray-200 flex flex-wrap justify-center md:justify-between items-center gap-6 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    <span className="text-lg font-bold font-serif text-red-600">Inc42</span>
                    <span className="text-lg font-bold text-red-700">♦ APN NEWS</span>
                    <span className="text-lg font-bold text-orange-500">YOURSTORY</span>
                    <span className="text-lg font-bold font-serif text-black">THE ECONOMIC TIMES</span>
                    <span className="text-lg font-bold text-blue-800">Business Standard</span>
                </div>
            </div>
        </section>
    );
};

export default NewsSection;