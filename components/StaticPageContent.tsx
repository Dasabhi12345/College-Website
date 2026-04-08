import React from 'react';
import { StaticPage } from '../types';

interface StaticPageContentProps {
    page: StaticPage;
    onBack: () => void;
}

const StaticPageContent: React.FC<StaticPageContentProps> = ({ page, onBack }) => {
    return (
        <div className="min-h-screen bg-white font-inter">
            {/* Header Spacer */}
            <div className="h-20"></div>

            <div className="max-w-4xl mx-auto px-4 py-12">
                <button 
                    onClick={onBack}
                    className="flex items-center gap-2 text-slate-500 hover:text-orange-600 transition mb-8 font-bold text-sm"
                >
                    <i className="fas fa-arrow-left"></i> Back to Home
                </button>

                <article className="prose prose-slate max-w-none">
                    <h1 className="text-4xl font-black text-slate-900 mb-4">{page.title}</h1>
                    <div className="flex items-center gap-4 text-xs text-slate-400 mb-8 pb-8 border-b border-gray-100">
                        <span><i className="far fa-calendar-alt mr-1"></i> Last Updated: {page.lastUpdated}</span>
                        <span><i className="fas fa-check-circle text-green-500 mr-1"></i> Verified Content</span>
                    </div>
                    
                    <div 
                        className="static-page-body text-slate-700 leading-relaxed space-y-6"
                        dangerouslySetInnerHTML={{ __html: page.content }}
                    />
                </article>
            </div>
        </div>
    );
};

export default StaticPageContent;
