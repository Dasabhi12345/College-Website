import React, { useEffect } from 'react';

interface VirtualExpoPageProps {
    onBack: () => void;
}

const VirtualExpoPage: React.FC<VirtualExpoPageProps> = ({ onBack }) => {
    useEffect(() => { window.scrollTo(0, 0); }, []);

    return (
        <div className="bg-gray-50 min-h-screen pb-12 font-inter">
            <div className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-[1280px] mx-auto px-4 h-16 flex items-center gap-4">
                    <button onClick={onBack} className="text-gray-600 hover:text-blue-600 transition p-2 rounded-full hover:bg-gray-100">
                        <i className="fas fa-arrow-left text-xl"></i>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900">Virtual Education Expo</h1>
                </div>
            </div>

            <div className="max-w-[1000px] mx-auto px-4 py-8">
                <div className="relative rounded-2xl overflow-hidden mb-8 shadow-xl">
                    <img src="https://images.unsplash.com/photo-1544531586-fde5298cdd40?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Virtual Expo" className="w-full h-64 object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex flex-col justify-end p-8">
                        <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded w-fit mb-2 animate-pulse">LIVE NOW</span>
                        <h2 className="text-3xl font-bold text-white mb-2">Admission Dunia Education Fair 2025</h2>
                        <p className="text-gray-200 mb-4">Interact with top universities, education counselors, and alumni directly from your home.</p>
                        <button className="bg-white text-red-600 font-bold py-2 px-6 rounded-full w-fit hover:bg-gray-100 transition">Join Main Hall</button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-bold text-lg text-gray-900">Upcoming Webinar</h3>
                                <p className="text-sm text-gray-500">"Future of AI in India"</p>
                            </div>
                            <div className="bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1 rounded-full">Tomorrow, 4 PM</div>
                        </div>
                        <div className="flex items-center gap-3 mb-4">
                             <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Speaker" className="w-10 h-10 rounded-full" />
                             <div className="text-sm">
                                 <div className="font-bold text-gray-800">Dr. Rajesh Kumar</div>
                                 <div className="text-gray-500">HoD, IIT Delhi</div>
                             </div>
                        </div>
                        <button className="w-full border border-blue-600 text-blue-600 font-bold py-2 rounded-lg hover:bg-blue-50 transition">Register for Free</button>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-bold text-lg text-gray-900">Alumni Talk</h3>
                                <p className="text-sm text-gray-500">"How I cracked Google"</p>
                            </div>
                            <div className="bg-green-50 text-green-600 text-xs font-bold px-3 py-1 rounded-full">28 Nov, 6 PM</div>
                        </div>
                        <div className="flex items-center gap-3 mb-4">
                             <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Speaker" className="w-10 h-10 rounded-full" />
                             <div className="text-sm">
                                 <div className="font-bold text-gray-800">Sneha Gupta</div>
                                 <div className="text-gray-500">SDE II, Google</div>
                             </div>
                        </div>
                        <button className="w-full border border-blue-600 text-blue-600 font-bold py-2 rounded-lg hover:bg-blue-50 transition">Register for Free</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VirtualExpoPage;