import React, { useState, useMemo } from 'react';
import { University } from '../types';

interface SearchPageProps {
    universities: University[];
    onUniversityClick: (id: string | number) => void;
    onNavigate: (view: any) => void;
}

const SearchPage: React.FC<SearchPageProps> = ({ universities, onUniversityClick, onNavigate }) => {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredUniversities = useMemo(() => {
        if (!searchQuery.trim()) return [];
        const query = searchQuery.toLowerCase();
        return universities.filter(uni => 
            (uni.name?.toLowerCase().includes(query)) || 
            (uni.shortName?.toLowerCase().includes(query)) ||
            (uni.fullTitle?.toLowerCase().includes(query)) ||
            (uni.location?.toLowerCase().includes(query)) ||
            (uni.course?.toLowerCase().includes(query))
        );
    }, [universities, searchQuery]);

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Search Header */}
            <div className="bg-white border-b border-gray-100 sticky top-0 z-30 pt-4 pb-4 px-4 shadow-sm">
                <div className="max-w-4xl mx-auto flex items-center gap-3">
                    <button 
                        onClick={() => onNavigate('home')}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <i className="fas fa-arrow-left text-gray-600"></i>
                    </button>
                    <div className="relative flex-1">
                        <input 
                            type="text" 
                            autoFocus
                            placeholder="Search for universities, colleges, courses..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-10 py-3 bg-gray-100 border-none rounded-2xl text-base focus:ring-2 focus:ring-orange-500 transition-all"
                        />
                        <i className="fas fa-search absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"></i>
                        {searchQuery && (
                            <button 
                                onClick={() => setSearchQuery('')}
                                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                <i className="fas fa-times-circle"></i>
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-4xl mx-auto px-4 py-6">
                {!searchQuery.trim() ? (
                    <div className="text-center py-20">
                        <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="fas fa-search text-orange-500 text-3xl"></i>
                        </div>
                        <h2 className="text-xl font-bold text-gray-900">Search for Universities</h2>
                        <p className="text-gray-500 mt-2">Type the name of a university, course, or location to get started.</p>
                        
                        {/* Quick Suggestions */}
                        <div className="mt-10">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Popular Searches</p>
                            <div className="flex flex-wrap justify-center gap-2">
                                {['Amity', 'Jain', 'MBA', 'MCA', 'Delhi', 'Mumbai'].map(tag => (
                                    <button 
                                        key={tag}
                                        onClick={() => setSearchQuery(tag)}
                                        className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-600 hover:border-orange-500 hover:text-orange-600 transition-all"
                                    >
                                        {tag}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : filteredUniversities.length > 0 ? (
                    <div className="space-y-4">
                        <p className="text-sm text-gray-500 font-medium">{filteredUniversities.length} results found for "{searchQuery}"</p>
                        {filteredUniversities.map(uni => (
                            <div 
                                key={uni.id}
                                onClick={() => onUniversityClick(uni.id)}
                                className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer group"
                            >
                                <div className="flex gap-4">
                                    <div className="w-16 h-16 rounded-xl bg-gray-50 flex items-center justify-center overflow-hidden border border-gray-100 flex-shrink-0">
                                        <img 
                                            src={uni.logoUrl || null} 
                                            alt={uni.name} 
                                            className="w-12 h-12 object-contain"
                                            referrerPolicy="no-referrer"
                                        />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start">
                                            <h3 className="font-bold text-gray-900 group-hover:text-orange-600 transition-colors truncate">{uni.name}</h3>
                                            <div className="flex items-center gap-1 bg-green-50 px-2 py-0.5 rounded text-green-600 text-[10px] font-bold">
                                                <i className="fas fa-star text-[8px]"></i>
                                                {uni.rating}
                                            </div>
                                        </div>
                                        <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                            <i className="fas fa-map-marker-alt text-[10px]"></i>
                                            {uni.location}
                                        </p>
                                        <div className="mt-3 flex flex-wrap gap-2">
                                            <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-0.5 rounded uppercase tracking-wider">{uni.course}</span>
                                            <span className="text-[10px] font-bold bg-orange-50 text-orange-600 px-2 py-0.5 rounded uppercase tracking-wider">{uni.fees}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        <i className="fas fa-chevron-right text-gray-300 group-hover:text-orange-500 transition-colors"></i>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="fas fa-search-minus text-gray-400 text-3xl"></i>
                        </div>
                        <h2 className="text-xl font-bold text-gray-900">No results found</h2>
                        <p className="text-gray-500 mt-2">We couldn't find any university matching "{searchQuery}". Try a different search term.</p>
                        <button 
                            onClick={() => setSearchQuery('')}
                            className="mt-6 text-orange-600 font-bold hover:underline"
                        >
                            Clear Search
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SearchPage;
