import React, { useEffect, useState } from 'react';

interface VerifyUniversityPageProps {
    onBack: () => void;
}

const VerifyUniversityPage: React.FC<VerifyUniversityPageProps> = ({ onBack }) => {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const [search, setSearch] = useState('');
    const [result, setResult] = useState<null | { name: string, status: string, approvals: string[] }>(null);

    const handleCheck = () => {
        if (!search) return;
        // Mock result
        setResult({
            name: search,
            status: "Approved",
            approvals: ["UGC", "DEB", "NAAC A+"]
        });
    };

    return (
        <div className="bg-gray-50 min-h-screen pb-12 font-inter">
            <div className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-[1280px] mx-auto px-4 h-16 flex items-center gap-4">
                    <button onClick={onBack} className="text-gray-600 hover:text-blue-600 transition p-2 rounded-full hover:bg-gray-100">
                        <i className="fas fa-arrow-left text-xl"></i>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900">Verify University</h1>
                </div>
            </div>

            <div className="max-w-[800px] mx-auto px-4 py-12">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                        <i className="fas fa-check-circle text-3xl"></i>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Check University Approval Status</h2>
                    <p className="text-gray-500">Ensure your degree is valid. Check UGC-DEB status instantly.</p>
                </div>

                <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                    <label className="block text-sm font-bold text-gray-700 mb-2">Enter University Name</label>
                    <div className="flex gap-2 mb-6">
                        <input 
                            type="text" 
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="e.g. Amity University" 
                            className="flex-1 bg-white border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500" 
                        />
                        <button onClick={handleCheck} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition">Check</button>
                    </div>

                    {result && (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-6 animate-fadeIn">
                            <div className="flex items-center gap-3 mb-2">
                                <i className="fas fa-check-circle text-green-600 text-xl"></i>
                                <h3 className="text-xl font-bold text-green-800">{result.name} is Valid!</h3>
                            </div>
                            <p className="text-green-700 mb-4">This university is authorized to offer online degrees.</p>
                            <div className="flex gap-2">
                                {result.approvals.map(app => (
                                    <span key={app} className="bg-white text-green-600 font-bold text-xs px-3 py-1 rounded border border-green-200">{app}</span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default VerifyUniversityPage;