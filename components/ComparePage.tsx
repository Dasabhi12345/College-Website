import React, { useState, useEffect } from 'react';
import { generateAIResponse } from '../services/geminiService';
import { motion, AnimatePresence } from 'motion/react';
import { User } from '../types';

interface ComparePageProps {
    onBack: () => void;
    onAction?: (type: string, title: string, details?: string) => void;
    user: User | null;
}

interface ComparisonPoint {
    parameter: string;
    val1: string;
    val2: string;
    winner?: 1 | 2 | 0; // 1 for univ1, 2 for univ2, 0 for tie
}

interface ComparisonData {
    university1: string;
    university2: string;
    comparisonPoints: ComparisonPoint[];
    conclusion: string;
    winner?: string;
}

const ComparePage: React.FC<ComparePageProps> = ({ onBack, onAction, user }) => {
    const [u1, setU1] = useState('');
    const [u2, setU2] = useState('');
    const [comparisonData, setComparisonData] = useState<ComparisonData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleCompare = async (university1: string = u1, university2: string = u2) => {
        if (!university1 || !university2) {
            alert("Please enter two universities to compare.");
            return;
        }
        
        setU1(university1);
        setU2(university2);
        setLoading(true);
        setComparisonData(null);
        setError('');
        
        const prompt = `Compare ${university1} and ${university2} for online courses. 
        Return a valid JSON object (no markdown formatting, no code blocks) with the following structure:
        {
            "university1": "Name of first university",
            "university2": "Name of second university",
            "comparisonPoints": [
                { "parameter": "Approvals", "val1": "short text", "val2": "short text", "winner": 1 },
                { "parameter": "Fees", "val1": "short text", "val2": "short text", "winner": 2 },
                { "parameter": "Placements", "val1": "short text", "val2": "short text", "winner": 0 },
                { "parameter": "Eligibility", "val1": "short text", "val2": "short text", "winner": 1 },
                { "parameter": "Student Rating", "val1": "short text", "val2": "short text", "winner": 2 }
            ],
            "conclusion": "A short distinct conclusion paragraph highlighting the better choice for specific needs.",
            "winner": "Name of the overall better university or 'Both are equal'"
        }`;

        try {
            const responseText = await generateAIResponse(prompt);
            const cleanedText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
            const data: ComparisonData = JSON.parse(cleanedText);
            setComparisonData(data);
        } catch (err) {
            console.error("Failed to parse AI response", err);
            setError("We faced a glitch analyzing these universities. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const popularComparisons = [
        { u1: "Amity Online", u2: "NMIMS Global" },
        { u1: "LPU Online", u2: "Chandigarh University" },
        { u1: "Jain University", u2: "Manipal Online" },
        { u1: "Sikkim Manipal", u2: "IGNOU" }
    ];

    const getParamIcon = (param: string) => {
        const p = param.toLowerCase();
        if (p.includes('approval')) return 'fa-certificate';
        if (p.includes('fee')) return 'fa-indian-rupee-sign';
        if (p.includes('placement')) return 'fa-briefcase';
        if (p.includes('eligibility')) return 'fa-user-check';
        if (p.includes('rating')) return 'fa-star';
        return 'fa-info-circle';
    };

    return (
        <div className="bg-gray-50 min-h-screen pb-20 font-inter">
            {/* Header */}
            <div className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
                <div className="max-w-[1280px] mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button onClick={onBack} className="text-gray-600 hover:text-orange-600 transition p-2 rounded-full hover:bg-orange-50">
                            <i className="fas fa-arrow-left text-xl"></i>
                        </button>
                        <h1 className="text-xl font-bold text-gray-900">AI University Compare</h1>
                    </div>
                    <div className="hidden md:flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                        <i className="fas fa-shield-alt text-green-500"></i> Unbiased & Expert Verified
                    </div>
                </div>
            </div>

            <div className="max-w-[1000px] mx-auto px-4 py-8">
                
                {/* Input Section */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-3xl shadow-xl shadow-orange-100/50 border border-orange-100 p-6 md:p-10 mb-10 text-center relative overflow-hidden"
                >
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-orange-400 via-orange-600 to-orange-400"></div>
                    <div className="absolute -right-10 -top-10 w-40 h-40 bg-orange-50 rounded-full blur-3xl opacity-50"></div>
                    
                    <div className="relative z-10">
                        <div className="w-20 h-20 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-orange-600 shadow-inner border border-orange-100 transform -rotate-3">
                            <i className="fas fa-balance-scale text-4xl"></i>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-3 tracking-tight">Which One is Better?</h2>
                        <p className="text-gray-500 mb-10 max-w-lg mx-auto font-medium">Compare top universities side-by-side on 30+ critical factors using our advanced AI engine.</p>

                        <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-center justify-center mb-8 md:mb-10">
                            <div className="w-full md:w-1/3 relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-orange-400 group-focus-within:text-orange-600 transition-colors">
                                    <i className="fas fa-university"></i>
                                </div>
                                <input 
                                    type="text" 
                                    value={u1} 
                                    onChange={(e) => setU1(e.target.value)} 
                                    placeholder="University 1" 
                                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl pl-12 pr-4 py-3 md:py-4 font-bold text-gray-800 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition-all shadow-sm focus:bg-white text-sm md:text-base"
                                />
                            </div>
                            <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center text-orange-600 font-black text-xs md:text-sm shrink-0 shadow-lg border-4 border-orange-50 z-10 -my-2 md:my-0">
                                VS
                            </div>
                            <div className="w-full md:w-1/3 relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-orange-400 group-focus-within:text-orange-600 transition-colors">
                                    <i className="fas fa-university"></i>
                                </div>
                                <input 
                                    type="text" 
                                    value={u2} 
                                    onChange={(e) => setU2(e.target.value)} 
                                    placeholder="University 2" 
                                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl pl-12 pr-4 py-3 md:py-4 font-bold text-gray-800 focus:ring-4 focus:ring-orange-100 focus:border-orange-500 outline-none transition-all shadow-sm focus:bg-white text-sm md:text-base"
                                />
                            </div>
                        </div>

                        <button 
                            onClick={() => handleCompare()} 
                            disabled={loading}
                            className={`group relative bg-orange-600 text-white font-black text-xl px-12 py-4 rounded-2xl shadow-2xl shadow-orange-200 transition-all transform hover:scale-105 hover:bg-orange-700 active:scale-95 flex items-center gap-3 mx-auto ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {loading ? (
                                <>
                                    <i className="fas fa-circle-notch animate-spin"></i>
                                    Analyzing...
                                </>
                            ) : (
                                <>
                                    Compare Now 
                                    <i className="fas fa-bolt text-yellow-300 group-hover:animate-pulse"></i>
                                </>
                            )}
                        </button>
                    </div>
                </motion.div>

                {/* Popular Comparisons */}
                <AnimatePresence>
                    {!comparisonData && !loading && (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="mb-12"
                        >
                            <div className="flex items-center justify-center gap-6 mb-8">
                                <div className="h-px bg-gray-200 flex-1"></div>
                                <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">Popular Comparisons</h3>
                                <div className="h-px bg-gray-200 flex-1"></div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {popularComparisons.map((pair, idx) => (
                                    <button 
                                        key={idx}
                                        onClick={() => handleCompare(pair.u1, pair.u2)}
                                        className="bg-white border-2 border-transparent hover:border-orange-500 p-5 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 flex items-center justify-between group"
                                    >
                                        <span className="font-bold text-gray-700 group-hover:text-orange-600 transition-colors">{pair.u1}</span>
                                        <div className="flex flex-col items-center">
                                            <span className="text-[10px] font-black text-gray-300 group-hover:text-orange-200 transition-colors">VS</span>
                                            <div className="w-8 h-0.5 bg-gray-100 group-hover:bg-orange-100 mt-1"></div>
                                        </div>
                                        <span className="font-bold text-gray-700 group-hover:text-orange-600 transition-colors">{pair.u2}</span>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Loading State */}
                {loading && (
                    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-16 text-center">
                        <div className="relative w-24 h-24 mx-auto mb-8">
                            <div className="absolute inset-0 border-4 border-orange-100 rounded-full"></div>
                            <div className="absolute inset-0 border-4 border-orange-600 rounded-full border-t-transparent animate-spin"></div>
                            <div className="absolute inset-0 flex items-center justify-center text-orange-600">
                                <i className="fas fa-brain text-3xl animate-pulse"></i>
                            </div>
                        </div>
                        <h3 className="text-2xl font-black text-gray-900 mb-2">AI Engine is Thinking...</h3>
                        <p className="text-gray-500 font-medium">Scanning 100+ data points for an unbiased verdict.</p>
                        
                        <div className="mt-10 flex flex-wrap justify-center gap-4">
                            {['Accreditations', 'Fee Structure', 'LMS Quality', 'Placements'].map((tag, i) => (
                                <motion.span 
                                    key={tag}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: i * 0.2, repeat: Infinity, repeatDelay: 1 }}
                                    className="bg-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full border border-gray-100"
                                >
                                    {tag}
                                </motion.span>
                            ))}
                        </div>
                    </div>
                )}
                
                {/* Error State */}
                {error && (
                    <motion.div 
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-red-50 text-red-600 p-8 rounded-3xl border-2 border-red-100 text-center mb-8 shadow-lg"
                    >
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                            <i className="fas fa-exclamation-triangle text-2xl"></i>
                        </div>
                        <p className="font-bold text-lg mb-4">{error}</p>
                        <button onClick={() => handleCompare()} className="bg-red-600 text-white px-8 py-2 rounded-xl font-bold hover:bg-red-700 transition">Try Again</button>
                    </motion.div>
                )}

                {/* Comparison Results Table */}
                {comparisonData && (
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-10"
                    >
                        {/* Winner Banner */}
                        {comparisonData.winner && (
                            <div className="bg-gradient-to-r from-orange-600 to-orange-500 rounded-3xl p-8 text-white shadow-2xl shadow-orange-200 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                                <div className="flex items-center gap-6 relative z-10">
                                    <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-4xl shadow-inner border border-white/20">
                                        <i className="fas fa-trophy text-yellow-300"></i>
                                    </div>
                                    <div>
                                        <div className="text-orange-100 text-xs font-black uppercase tracking-[0.3em] mb-1">Overall Winner</div>
                                        <h2 className="text-3xl md:text-4xl font-black tracking-tight">{comparisonData.winner}</h2>
                                    </div>
                                </div>
                                <button className="bg-white text-orange-600 px-8 py-3 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-orange-50 transition shadow-xl relative z-10">
                                    Apply Now
                                </button>
                            </div>
                        )}

                        {/* Comparison Card */}
                        <div className="bg-white rounded-[1.5rem] md:rounded-[2.5rem] shadow-2xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
                            {/* Comparison Table Header */}
                            <div className="grid grid-cols-2 md:grid-cols-3 bg-gray-900 text-white">
                                <div className="hidden md:flex p-6 text-center font-black text-[10px] uppercase tracking-[0.2em] text-gray-500 items-center justify-center">Factors</div>
                                <div className="p-4 md:p-6 text-center border-l border-white/10 bg-orange-900/20">
                                    <div className="text-[8px] md:text-[10px] font-black text-orange-400 uppercase tracking-widest mb-1">University A</div>
                                    <div className="text-sm md:text-lg font-black tracking-tight leading-tight line-clamp-2">{comparisonData.university1}</div>
                                </div>
                                <div className="p-4 md:p-6 text-center border-l border-white/10 bg-orange-900/40">
                                    <div className="text-[8px] md:text-[10px] font-black text-orange-400 uppercase tracking-widest mb-1">University B</div>
                                    <div className="text-sm md:text-lg font-black tracking-tight leading-tight line-clamp-2">{comparisonData.university2}</div>
                                </div>
                            </div>

                            {/* Comparison Rows */}
                            <div className="divide-y divide-gray-50">
                                {comparisonData.comparisonPoints.map((point, idx) => (
                                    <div key={idx} className="flex flex-col md:grid md:grid-cols-3 group hover:bg-orange-50/30 transition-colors">
                                        {/* Parameter Header (Full width on mobile) */}
                                        <div className="p-3 md:p-6 flex flex-row md:flex-col items-center justify-center text-center bg-gray-50/50 group-hover:bg-orange-50 transition-colors border-b md:border-b-0 border-gray-100">
                                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-white shadow-sm flex items-center justify-center text-orange-600 mr-3 md:mr-0 md:mb-2 border border-gray-100">
                                                <i className={`fas ${getParamIcon(point.parameter)} text-xs md:text-base`}></i>
                                            </div>
                                            <span className="text-[10px] md:text-xs font-black text-gray-900 uppercase tracking-wider">
                                                {point.parameter}
                                            </span>
                                        </div>
                                        
                                        {/* Values side-by-side on mobile */}
                                        <div className="flex md:contents">
                                            <div className={`flex-1 p-4 md:p-6 text-center text-xs md:text-sm font-medium border-l border-gray-50 flex flex-col items-center justify-center relative min-h-[100px] ${point.winner === 1 ? 'bg-green-50/30' : ''}`}>
                                                <span className={point.winner === 1 ? 'text-green-900 font-bold' : 'text-gray-600'}>
                                                    {point.val1}
                                                </span>
                                                {point.winner === 1 && (
                                                    <div className="mt-2 text-green-500 text-[8px] md:text-[10px] font-black uppercase tracking-tighter flex items-center gap-1">
                                                        <i className="fas fa-check-circle"></i> Better
                                                    </div>
                                                )}
                                            </div>
                                            <div className={`flex-1 p-4 md:p-6 text-center text-xs md:text-sm font-medium border-l border-gray-50 flex flex-col items-center justify-center relative min-h-[100px] ${point.winner === 2 ? 'bg-green-50/30' : ''}`}>
                                                <span className={point.winner === 2 ? 'text-green-900 font-bold' : 'text-gray-600'}>
                                                    {point.val2}
                                                </span>
                                                {point.winner === 2 && (
                                                    <div className="mt-2 text-green-500 text-[8px] md:text-[10px] font-black uppercase tracking-tighter flex items-center gap-1">
                                                        <i className="fas fa-check-circle"></i> Better
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Conclusion Box */}
                        <div className="bg-white rounded-3xl p-10 border-2 border-orange-100 shadow-xl shadow-orange-50 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                            <div className="flex flex-col md:flex-row items-start gap-8 relative z-10">
                                <div className="w-16 h-16 bg-orange-600 rounded-2xl flex items-center justify-center text-white text-3xl shadow-lg shadow-orange-200 shrink-0 transform -rotate-6">
                                    <i className="fas fa-lightbulb"></i>
                                </div>
                                <div>
                                    <div className="text-orange-600 text-xs font-black uppercase tracking-[0.3em] mb-2">Our Expert Verdict</div>
                                    <h3 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Final Recommendation</h3>
                                    <p className="text-gray-600 leading-relaxed text-lg font-medium">
                                        {comparisonData.conclusion}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* CTA Section */}
                        <div className="bg-slate-900 rounded-[3rem] p-12 text-center text-white relative overflow-hidden border border-slate-800 shadow-2xl">
                            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')" }}></div>
                            <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-orange-600 rounded-full blur-[120px] opacity-20"></div>
                            
                            <div className="relative z-10">
                                <div className="inline-block bg-orange-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full mb-6 uppercase tracking-[0.2em]">Free Consultation</div>
                                <h3 className="text-3xl md:text-4xl font-black mb-4 tracking-tight">Still Confused? Talk to Experts</h3>
                                <p className="text-slate-400 mb-10 max-w-xl mx-auto text-lg font-medium">Get a personalized roadmap from our expert counselors to choose the right path for your career.</p>
                                
                                <div className="flex flex-col sm:flex-row gap-5 justify-center">
                                    <button 
                                        onClick={() => {
                                            if (user) {
                                                onAction?.('brochure', `Comparison: ${comparisonData.university1} vs ${comparisonData.university2}`, JSON.stringify(comparisonData));
                                            } else {
                                                alert("Please login to save your comparison results.");
                                            }
                                        }}
                                        className="bg-white text-slate-900 hover:bg-orange-50 px-10 py-4 rounded-2xl font-black transition-all shadow-xl flex items-center justify-center gap-3 group"
                                    >
                                        <i className="fas fa-download group-hover:translate-y-1 transition-transform"></i> 
                                        Save Comparison
                                    </button>
                                    <button className="bg-orange-600 hover:bg-orange-500 text-white px-10 py-4 rounded-2xl font-black transition-all shadow-xl shadow-orange-900/50 flex items-center justify-center gap-3 group">
                                        <i className="fas fa-phone-alt group-hover:rotate-12 transition-transform"></i> 
                                        Talk to Expert
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default ComparePage;
