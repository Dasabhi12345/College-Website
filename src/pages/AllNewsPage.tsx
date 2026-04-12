import React, { useEffect } from 'react';
import { NewsItem } from '../types';

interface AllNewsPageProps {
    newsItems: NewsItem[];
    onBack: () => void;
    onNewsClick: (id: string | number) => void;
}

const AllNewsPage: React.FC<AllNewsPageProps> = ({ newsItems, onBack, onNewsClick }) => {
    
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-gray-50 min-h-screen pb-12">
            {/* Header */}
            <div className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-[1280px] mx-auto px-4 h-16 flex items-center gap-4">
                    <button onClick={onBack} className="text-gray-600 hover:text-blue-600 transition p-2 rounded-full hover:bg-gray-100">
                        <i className="fas fa-arrow-left text-xl"></i>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900">Media Coverage & News</h1>
                </div>
            </div>

            <div className="max-w-[1280px] mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {newsItems.map((news) => (
                        <div key={news.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-lg transition flex flex-col group h-full">
                            <div className="h-48 bg-gray-100 relative cursor-pointer" onClick={() => onNewsClick(news.id)}>
                                <img src={news.image || null} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                                <div className="absolute top-4 left-4 bg-white px-3 py-1.5 rounded shadow-sm z-10">
                                    {news.sourceLogo ? (
                                        <img src={news.sourceLogo || null} alt={news.source} className="h-5 object-contain pointer-events-none" />
                                    ) : (
                                        <span className={`${news.sourceColor || 'text-gray-800'} font-bold text-xs uppercase tracking-wide`}>{news.source}</span>
                                    )}
                                </div>
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <h3 
                                    className="font-bold text-gray-900 text-xl mb-3 leading-tight cursor-pointer hover:text-blue-600 transition"
                                    onClick={() => onNewsClick(news.id)}
                                >
                                    {news.title}
                                </h3>
                                <p className="text-gray-600 mb-6 flex-1 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: news.desc }} />
                                <button 
                                    onClick={() => onNewsClick(news.id)} 
                                    className="w-full bg-blue-50 text-blue-600 font-bold py-3 rounded-lg hover:bg-blue-600 hover:text-white transition mt-auto flex items-center justify-center gap-2 group-hover:shadow-md"
                                >
                                    Read Full Article <i className="fas fa-arrow-right text-xs"></i>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AllNewsPage;