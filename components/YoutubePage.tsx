import React from 'react';

interface YoutubePageProps {
    onBack: () => void;
}

const YoutubePage: React.FC<YoutubePageProps> = ({ onBack }) => {
    const videos = [
        { id: 1, title: "Top 10 MBA Colleges in India 2024", views: "1.2M", date: "2 days ago", thumbnail: "https://picsum.photos/seed/edu1/400/225" },
        { id: 2, title: "How to get 100% Scholarship?", views: "850K", date: "1 week ago", thumbnail: "https://picsum.photos/seed/edu2/400/225" },
        { id: 3, title: "Life at IIM Ahmedabad - Student Review", views: "2.1M", date: "1 month ago", thumbnail: "https://picsum.photos/seed/edu3/400/225" },
        { id: 4, title: "Engineering vs Medical: Which one to choose?", views: "500K", date: "3 weeks ago", thumbnail: "https://picsum.photos/seed/edu4/400/225" },
    ];

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
                    <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition">
                        <i className="fas fa-arrow-left text-gray-600"></i>
                    </button>
                    <div className="flex items-center gap-2">
                        <i className="fab fa-youtube text-red-600 text-2xl"></i>
                        <h1 className="text-xl font-bold text-gray-900">Admission Dunia TV</h1>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-gray-900">Latest Uploads</h2>
                    <button className="text-red-600 font-bold hover:underline">Subscribe</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {videos.map(video => (
                        <div key={video.id} className="group cursor-pointer">
                            <div className="relative aspect-video rounded-xl overflow-hidden mb-3">
                                <img src={video.thumbnail || null} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                                <div className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] px-1.5 py-0.5 rounded font-bold">12:45</div>
                            </div>
                            <h3 className="font-bold text-gray-900 line-clamp-2 group-hover:text-red-600 transition-colors">{video.title}</h3>
                            <div className="flex items-center gap-2 mt-2 text-xs text-gray-500 font-medium">
                                <span>{video.views} views</span>
                                <span>•</span>
                                <span>{video.date}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default YoutubePage;
