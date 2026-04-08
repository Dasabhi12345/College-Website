import React, { useEffect, useState } from 'react';

interface ROICalculatorPageProps {
    onBack: () => void;
}

const ROICalculatorPage: React.FC<ROICalculatorPageProps> = ({ onBack }) => {
    const [fees, setFees] = useState(200000);
    const [salary, setSalary] = useState(600000);
    
    useEffect(() => { window.scrollTo(0, 0); }, []);

    const roi = ((salary - fees) / fees) * 100;
    const yearsToRecover = fees / (salary * 0.2); // Assuming 20% savings

    return (
        <div className="bg-gray-50 min-h-screen pb-12 font-inter">
            <div className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-[1280px] mx-auto px-4 h-16 flex items-center gap-4">
                    <button onClick={onBack} className="text-gray-600 hover:text-blue-600 transition p-2 rounded-full hover:bg-gray-100">
                        <i className="fas fa-arrow-left text-xl"></i>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900">ROI Calculator</h1>
                </div>
            </div>

            <div className="max-w-[800px] mx-auto px-4 py-12">
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                    <div className="p-8 border-b border-gray-100">
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Calculate Your Education ROI</h2>
                        <p className="text-gray-500">See how fast your degree pays for itself.</p>
                    </div>
                    
                    <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Total Course Fees (₹)</label>
                                <input 
                                    type="number" 
                                    value={fees} 
                                    onChange={(e) => setFees(Number(e.target.value))}
                                    className="w-full bg-white border border-gray-300 rounded-lg p-3 font-bold text-gray-800"
                                />
                                <input 
                                    type="range" 
                                    min="50000" max="1000000" step="10000"
                                    value={fees}
                                    onChange={(e) => setFees(Number(e.target.value))}
                                    className="w-full mt-2 accent-blue-600"
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Expected Annual Salary (₹)</label>
                                <input 
                                    type="number" 
                                    value={salary} 
                                    onChange={(e) => setSalary(Number(e.target.value))}
                                    className="w-full bg-white border border-gray-300 rounded-lg p-3 font-bold text-gray-800"
                                />
                                <input 
                                    type="range" 
                                    min="300000" max="5000000" step="50000"
                                    value={salary}
                                    onChange={(e) => setSalary(Number(e.target.value))}
                                    className="w-full mt-2 accent-green-600"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col justify-center items-center bg-gray-50 rounded-xl p-6 text-center">
                            <div className="text-sm font-bold text-gray-500 mb-2">Estimated ROI (1st Year)</div>
                            <div className="text-5xl font-black text-green-600 mb-4">{roi.toFixed(0)}%</div>
                            
                            <div className="w-full h-px bg-gray-200 my-4"></div>
                            
                            <div className="text-sm font-bold text-gray-500 mb-1">Time to Recover Cost</div>
                            <div className="text-xl font-bold text-gray-800">~{yearsToRecover.toFixed(1)} Years</div>
                            <p className="text-[10px] text-gray-400 mt-2">*Assuming 20% savings rate from salary</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ROICalculatorPage;