import React from 'react';

interface AppsPageProps {
    onBack: () => void;
}

const AppsPage: React.FC<AppsPageProps> = ({ onBack }) => {
    return (
        <div className="min-h-screen bg-white pb-20">
            <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
                    <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition">
                        <i className="fas fa-arrow-left text-gray-600"></i>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900">Download Our Apps</h1>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 py-16 text-center">
                <div className="w-24 h-24 bg-orange-500 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-orange-200">
                    <i className="fas fa-graduation-cap text-white text-4xl"></i>
                </div>
                <h2 className="text-4xl font-black text-gray-900 mb-4">Admission Dunia on the Go</h2>
                <p className="text-gray-500 text-lg mb-12 max-w-xl mx-auto">Get instant notifications, track your applications, and chat with mentors directly from your phone.</p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="bg-black text-white px-8 py-4 rounded-2xl flex items-center gap-4 hover:scale-105 transition-transform">
                        <i className="fab fa-apple text-3xl"></i>
                        <div className="text-left">
                            <p className="text-[10px] uppercase font-bold opacity-60">Download on the</p>
                            <p className="text-xl font-bold leading-tight">App Store</p>
                        </div>
                    </button>
                    <button className="bg-black text-white px-8 py-4 rounded-2xl flex items-center gap-4 hover:scale-105 transition-transform">
                        <i className="fab fa-google-play text-3xl"></i>
                        <div className="text-left">
                            <p className="text-[10px] uppercase font-bold opacity-60">Get it on</p>
                            <p className="text-xl font-bold leading-tight">Google Play</p>
                        </div>
                    </button>
                </div>

                <div className="mt-20 relative">
                    <div className="absolute inset-0 bg-gradient-to-b from-orange-50 to-transparent rounded-3xl -z-10"></div>
                    <img 
                        src="https://picsum.photos/seed/app/800/600" 
                        alt="App Mockup" 
                        className="mx-auto rounded-t-3xl shadow-2xl border-x border-t border-gray-100"
                        referrerPolicy="no-referrer"
                    />
                </div>
            </div>
        </div>
    );
};

export default AppsPage;
