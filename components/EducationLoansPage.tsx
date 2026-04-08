import React, { useEffect } from 'react';

interface EducationLoansPageProps {
    onBack: () => void;
}

const EducationLoansPage: React.FC<EducationLoansPageProps> = ({ onBack }) => {
    useEffect(() => { window.scrollTo(0, 0); }, []);

    return (
        <div className="bg-gray-50 min-h-screen pb-12 font-inter">
            <div className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-[1280px] mx-auto px-4 h-16 flex items-center gap-4">
                    <button onClick={onBack} className="text-gray-600 hover:text-blue-600 transition p-2 rounded-full hover:bg-gray-100">
                        <i className="fas fa-arrow-left text-xl"></i>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900">Education Loans</h1>
                </div>
            </div>

            <div className="max-w-[1000px] mx-auto px-4 py-8">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Easy EMI & Financing Options</h2>
                    <p className="text-gray-600">Don't let finances stop you from learning. We have partnered with top financial institutions.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center">
                        <div className="text-4xl font-bold text-blue-600 mb-2">0%</div>
                        <div className="font-bold text-gray-800 mb-2">Interest EMI</div>
                        <p className="text-xs text-gray-500">Available on select universities for up to 12 months.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center">
                        <div className="text-4xl font-bold text-green-600 mb-2">24h</div>
                        <div className="font-bold text-gray-800 mb-2">Approval</div>
                        <p className="text-xs text-gray-500">Quick digital process with minimal documentation.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center">
                        <div className="text-4xl font-bold text-purple-600 mb-2">10+</div>
                        <div className="font-bold text-gray-800 mb-2">Banking Partners</div>
                        <p className="text-xs text-gray-500">Includes HDFC, Bajaj Finserv, Propelld, and more.</p>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">Check Eligibility</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                            <input type="text" className="w-full bg-white border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500" placeholder="John Doe" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Mobile Number</label>
                            <input type="tel" className="w-full bg-white border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500" placeholder="+91 98765 43210" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Loan Amount Required</label>
                            <input type="number" className="w-full bg-white border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500" placeholder="₹ 2,00,000" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Employment Status</label>
                            <select className="w-full bg-white border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500">
                                <option>Salaried</option>
                                <option>Self-Employed</option>
                                <option>Student</option>
                            </select>
                        </div>
                    </div>
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl mt-8 transition shadow-lg shadow-blue-200">
                        Request Call Back
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EducationLoansPage;