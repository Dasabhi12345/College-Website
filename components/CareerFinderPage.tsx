import React, { useEffect, useState } from 'react';

interface CareerFinderPageProps {
    onBack: () => void;
}

const CareerFinderPage: React.FC<CareerFinderPageProps> = ({ onBack }) => {
    const [step, setStep] = useState(1);
    const [selectedInterest, setSelectedInterest] = useState('');

    useEffect(() => { window.scrollTo(0, 0); }, []);

    const interests = ["Technology & Coding", "Business & Management", "Art & Design", "Science & Research", "Healthcare", "Law & Policy"];

    return (
        <div className="bg-gray-50 min-h-screen pb-12 font-inter">
            <div className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-[1280px] mx-auto px-4 h-16 flex items-center gap-4">
                    <button onClick={onBack} className="text-gray-600 hover:text-blue-600 transition p-2 rounded-full hover:bg-gray-100">
                        <i className="fas fa-arrow-left text-xl"></i>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900">Career Finder</h1>
                </div>
            </div>

            <div className="max-w-[800px] mx-auto px-4 py-12">
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 md:p-12 text-center">
                    {step === 1 && (
                        <div className="animate-fadeIn">
                            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600">
                                <i className="fas fa-compass text-4xl"></i>
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">What interests you the most?</h2>
                            <p className="text-gray-500 mb-8">Select a field to get personalized career path recommendations.</p>
                            
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                {interests.map(interest => (
                                    <button 
                                        key={interest}
                                        onClick={() => setSelectedInterest(interest)}
                                        className={`p-4 rounded-xl border-2 font-semibold transition ${selectedInterest === interest ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-100 hover:border-blue-200 text-gray-600'}`}
                                    >
                                        {interest}
                                    </button>
                                ))}
                            </div>

                            <button 
                                onClick={() => selectedInterest && setStep(2)}
                                disabled={!selectedInterest}
                                className={`w-full py-3 rounded-xl font-bold text-white transition ${selectedInterest ? 'bg-blue-600 hover:bg-blue-700 shadow-lg' : 'bg-gray-300 cursor-not-allowed'}`}
                            >
                                Next Step
                            </button>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="animate-fadeIn">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Suggested Careers for "{selectedInterest}"</h2>
                            <div className="space-y-4 text-left">
                                <div className="bg-blue-50 p-5 rounded-xl border border-blue-100">
                                    <h3 className="font-bold text-blue-900 text-lg">Recommended: {selectedInterest === "Technology & Coding" ? "Full Stack Developer" : "Product Manager"}</h3>
                                    <p className="text-sm text-gray-600 mt-2">High demand, excellent salary growth, and remote work opportunities.</p>
                                    <div className="mt-4 flex gap-2">
                                        <button className="bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-lg">View Courses</button>
                                        <button className="border border-blue-600 text-blue-600 text-xs font-bold px-4 py-2 rounded-lg">Career Path</button>
                                    </div>
                                </div>
                                <div className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer transition">
                                    <h4 className="font-bold text-gray-800">Alternative Option 1</h4>
                                </div>
                                <div className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer transition">
                                    <h4 className="font-bold text-gray-800">Alternative Option 2</h4>
                                </div>
                            </div>
                            <button onClick={() => setStep(1)} className="mt-8 text-gray-400 hover:text-gray-600 text-sm">Start Over</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CareerFinderPage;