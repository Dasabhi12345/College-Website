import React, { useEffect } from 'react';
import { NewsItem } from '../types';

interface NewsPostPageProps {
    newsId: string | number;
    newsItems: NewsItem[];
    onBack: () => void;
}

const NewsPostPage: React.FC<NewsPostPageProps> = ({ newsId, newsItems, onBack }) => {
    const news = newsItems.find(item => item.id.toString() === newsId.toString());

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [newsId]);

    if (!news) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900">News Not Found</h2>
                    <button onClick={onBack} className="mt-4 text-orange-600 hover:underline">Go Back</button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white min-h-screen pb-12 font-inter">
            {/* Navigation Bar */}
            <div className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-gray-100 z-50">
                <div className="max-w-[800px] mx-auto px-4 h-16 flex items-center justify-between">
                    <button onClick={onBack} className="flex items-center gap-2 text-gray-600 hover:text-orange-600 transition group">
                        <i className="fas fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
                        <span className="font-medium text-sm">Back to News</span>
                    </button>
                    <div className="flex gap-3">
                         <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-orange-50 hover:text-orange-600 transition">
                             <i className="fas fa-share-alt text-xs"></i>
                         </button>
                         <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-orange-50 hover:text-orange-600 transition">
                             <i className="far fa-bookmark text-xs"></i>
                         </button>
                    </div>
                </div>
            </div>

            {/* Content Container */}
            <article className="max-w-[800px] mx-auto px-4 py-8">
                {/* Header Info */}
                <div className="mb-6 flex flex-wrap items-center gap-4 text-sm">
                    <span className="bg-orange-50 text-orange-700 font-bold px-3 py-1 rounded-full text-xs uppercase tracking-wide">
                        {news.source}
                    </span>
                    <span className="text-gray-500 flex items-center gap-1">
                        <i className="far fa-calendar-alt"></i> Nov 28, 2025
                    </span>
                    <span className="text-gray-500 flex items-center gap-1">
                        <i className="far fa-clock"></i> 4 min read
                    </span>
                </div>

                {/* Title */}
                <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 leading-tight">
                    {news.title}
                </h1>

                {/* Author Profile */}
                {news.author && (
                    <div className="flex items-center gap-3 mb-8 pb-8 border-b border-gray-100">
                        <img src={news.author.avatar || null} alt={news.author.name} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" />
                        <div>
                            <div className="font-bold text-gray-900 text-sm">{news.author.name}</div>
                            {news.author.role && (
                                <div className="text-xs text-gray-500">{news.author.role}</div>
                            )}
                        </div>
                        <button className="ml-auto text-orange-600 text-xs font-bold border border-orange-600 px-3 py-1 rounded-full hover:bg-orange-50 transition">
                            Follow
                        </button>
                    </div>
                )}

                {/* Hero Image */}
                <div className="rounded-xl overflow-hidden shadow-lg mb-8 aspect-video relative bg-gray-100">
                    <img src={news.image || null} alt={news.title} className="w-full h-full object-cover" />
                </div>

                {/* Article Body */}
                <div className="prose prose-lg prose-orange max-w-none text-gray-700 leading-relaxed">
                    {news.desc ? (
                        <div dangerouslySetInnerHTML={{ __html: news.desc }} />
                    ) : (
                        <>
                            <p className="font-medium text-xl text-gray-900 mb-6 border-l-4 border-orange-600 pl-4">
                                This is a placeholder for the article description. Please edit this news item to add real content.
                            </p>

                            <p className="mb-6">
                                In a significant development for the higher education sector in India, Admission Dunia has emerged as a key player in simplifying the complex landscape of online university admissions. With digital education gaining momentum post-2020, the need for a transparent, verified, and student-centric platform was more pressing than ever.
                            </p>

                            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Bridging the Gap Between Students and Universities</h2>
                            <p className="mb-6">
                                Students often face a dilemma when choosing between hundreds of online universities, each claiming to be the best. Admission Dunia addresses this by providing an <strong>AI-powered comparison tool</strong> that evaluates universities on over 30 critical parameters, including placement assistance, faculty quality, learning management systems (LMS), and student reviews.
                            </p>

                            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 my-8">
                                <h3 className="font-bold text-lg mb-2 text-gray-900">Key Highlights of the Platform</h3>
                                <ul className="list-disc pl-5 space-y-2 text-sm md:text-base">
                                    <li>Compare 100+ Government & Private Online Universities.</li>
                                    <li>Unbiased counseling from a team of 500+ experts.</li>
                                    <li>Post-admission support and community access.</li>
                                    <li>Verified student reviews and authentic placement data.</li>
                                </ul>
                            </div>

                            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">The 'Brands of Tomorrow' Recognition</h2>
                            <p className="mb-6">
                                Recently featured on JioHotstar's prestigious "Brands of Tomorrow" series, Admission Dunia was lauded for its impact on tier-2 and tier-3 city students, enabling them to access quality higher education without relocating. This recognition underscores the platform's commitment to democratizing education in India.
                            </p>

                            <p className="mb-6">
                                "Our mission is to ensure that every student makes an informed decision. Education is an investment, and we want to eliminate the guesswork," said the founder during the interview.
                            </p>

                            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Looking Ahead: 2026 and Beyond</h2>
                            <p className="mb-6">
                                As online degrees gain equivalence with regular degrees (as per UGC guidelines), platforms like Admission Dunia are set to play a pivotal role. The company plans to introduce more immersive career counseling tools and expand its mentorship network to cover international universities in the coming year.
                            </p>
                        </>
                    )}
                </div>

                {/* Footer / Share */}
                <div className="mt-12 pt-8 border-t border-gray-200">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="font-bold text-gray-900">Share this article:</div>
                        <div className="flex gap-4">
                            <button className="w-10 h-10 rounded-full bg-orange-600 text-white flex items-center justify-center hover:bg-orange-700 transition"><i className="fab fa-facebook-f"></i></button>
                            <button className="w-10 h-10 rounded-full bg-sky-500 text-white flex items-center justify-center hover:bg-sky-600 transition"><i className="fab fa-twitter"></i></button>
                            <button className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center hover:bg-green-600 transition"><i className="fab fa-whatsapp"></i></button>
                            <button className="w-10 h-10 rounded-full bg-orange-800 text-white flex items-center justify-center hover:bg-orange-900 transition"><i className="fab fa-linkedin-in"></i></button>
                        </div>
                    </div>
                </div>
            </article>
        </div>
    );
};

export default NewsPostPage;