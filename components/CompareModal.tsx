import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { generateAIResponse } from '../services/geminiService';

interface CompareModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const CompareModal: React.FC<CompareModalProps> = ({ isOpen, onClose }) => {
    const [u1, setU1] = useState('');
    const [u2, setU2] = useState('');
    const [result, setResult] = useState('');
    const [loading, setLoading] = useState(false);

    const handleCompare = async () => {
        if (!u1 || !u2) {
            alert("Please enter two universities to compare.");
            return;
        }
        
        setLoading(true);
        setResult('');
        
        const prompt = `Create a detailed comparison table between ${u1} and ${u2} for online courses. Focus on parameters like Fees, Placement Assistance, Accreditation, and Learning Mode. Output in Markdown format.`;
        const response = await generateAIResponse(prompt);
        
        setResult(response);
        setLoading(false);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[120] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
                <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                    <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                        <i className="fas fa-bolt text-orange-500"></i> AI Comparison
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <i className="fas fa-times text-xl"></i>
                    </button>
                </div>
                
                <div className="p-6 overflow-y-auto">
                    {!result && !loading && (
                        <div className="mb-6 text-center">
                            <h2 className="text-xl font-bold text-gray-900 mb-2">Compare Universities Instantly ✨</h2>
                            <p className="text-sm text-gray-500">Enter two university names to get a detailed AI-generated comparison table.</p>
                        </div>
                    )}

                    <div className="flex flex-col md:flex-row gap-4 mb-6">
                        <div className="flex-1">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">University 1</label>
                            <input 
                                type="text" 
                                value={u1} 
                                onChange={(e) => setU1(e.target.value)} 
                                placeholder="e.g. Amity Online" 
                                className="w-full bg-white border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
                            />
                        </div>
                        <div className="flex items-center justify-center pt-5">
                            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 font-bold text-xs">VS</div>
                        </div>
                        <div className="flex-1">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">University 2</label>
                            <input 
                                type="text" 
                                value={u2} 
                                onChange={(e) => setU2(e.target.value)} 
                                placeholder="e.g. Jain University" 
                                className="w-full bg-white border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
                            />
                        </div>
                    </div>

                    <button onClick={handleCompare} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2">
                        <span>Generate Comparison</span>
                        <i className="fas fa-magic"></i>
                    </button>

                    {/* Comparison Result Area */}
                    {result && (
                        <div className="mt-8 border-t border-gray-200 pt-6 prose prose-blue max-w-none text-sm">
                            <ReactMarkdown>{result}</ReactMarkdown>
                        </div>
                    )}
                    
                    {/* Loading State */}
                    {loading && (
                        <div className="mt-8 text-center py-8">
                            <div className="flex justify-center gap-2 mb-3">
                                <div className="w-2 h-2 bg-blue-600 rounded-full typing-dot"></div>
                                <div className="w-2 h-2 bg-blue-600 rounded-full typing-dot"></div>
                                <div className="w-2 h-2 bg-blue-600 rounded-full typing-dot"></div>
                            </div>
                            <p className="text-sm text-gray-500 font-medium">Analyzing data & generating table...</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CompareModal;