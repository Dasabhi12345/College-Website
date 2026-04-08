import React from 'react';
import { motion } from 'motion/react';
import { HeroSettings } from '../types';

interface HeroProps {
    onCompareClick: () => void;
    settings?: HeroSettings;
}

const Hero: React.FC<HeroProps> = ({ onCompareClick, settings }) => {
    const defaultSettings: HeroSettings = {
        title: "SIMPLIFYING <br /> LEARNERS' <br /> DECISIONS",
        subtitle: "Explore Your Options. Compare 100+ Online Universities on 30+ Factors with AI-powered insights.",
        badgeText: "The Story Behind",
        buttonText: "Compare Now",
        buttonLink: "#",
        secondaryButtonText: "Watch Now On JioHotstar",
        secondaryButtonLink: "#",
        bannerImage: "https://www.transparenttextures.com/patterns/cubes.png",
        stats: [
            { icon: 'fa-smile', value: '1 Lakh+', label: 'Trusted by Students' },
            { icon: 'fa-user-graduate', value: '500+', label: 'Expert Mentors' },
            { icon: 'fa-google', value: '4.8/5', label: 'Rating' }
        ],
        brands: [
            { name: "Admission Dunia", logo: "" },
            { name: "Brands of Tomorrow", logo: "" }
        ]
    };

    const s = settings || defaultSettings;

    return (
        <>
            {/* ================= DESKTOP/LARGE TABLET HERO SECTION ================= */}
            <section className="hidden lg:block bg-gradient-to-b from-orange-50 via-white to-white py-16 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-orange-50/50 skew-x-12 transform origin-top-right"></div>
                
                <div className="max-w-[1280px] w-full mx-auto px-4 relative z-10">
                    <div className="flex flex-row items-center gap-16">
                        {/* Left: Text Content */}
                        <motion.div 
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="w-1/2 space-y-8"
                        >
                            <div className="space-y-4">
                                <motion.div 
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2, duration: 0.5 }}
                                    className="inline-block bg-black text-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider transform -rotate-1 shadow-lg"
                                >
                                    {s.badgeText}
                                </motion.div>
                                <h1 className="text-7xl font-black text-gray-900 leading-[1.1] tracking-tight">
                                    {s.title.split('<br />').map((line, i) => (
                                        <React.Fragment key={i}>
                                            {line.includes("LEARNERS'") ? (
                                                <>
                                                    {line.split("LEARNERS'")[0]}
                                                    <span className="text-orange-500 relative inline-block">
                                                        LEARNERS'
                                                        <motion.div 
                                                            initial={{ width: 0 }}
                                                            animate={{ width: "100%" }}
                                                            transition={{ delay: 1, duration: 0.8 }}
                                                            className="absolute -bottom-2 left-0 h-2 bg-orange-200/50 -z-10 rounded-full blur-sm"
                                                        ></motion.div>
                                                    </span>
                                                    {line.split("LEARNERS'")[1]}
                                                </>
                                            ) : (
                                                <span dangerouslySetInnerHTML={{ __html: line }} />
                                            )}
                                            {i < s.title.split('<br />').length - 1 && <br />}
                                        </React.Fragment>
                                    ))}
                                </h1>
                                <p className="text-gray-600 font-bold text-lg max-w-xl">
                                    {s.subtitle}
                                </p>
                            </div>
                            
                            {/* Trust Badges */}
                            <div className="flex flex-wrap gap-5">
                                {s.stats.map((stat, i) => (
                                    <motion.div 
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.4 + (i * 0.1), duration: 0.5 }}
                                        className="flex items-center bg-white px-5 py-3 rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-orange-100 transition group cursor-default"
                                    >
                                        <div className={`w-10 h-10 rounded-full bg-${stat.color || 'orange'}-50 flex items-center justify-center text-${stat.color === 'green' ? 'green-600' : (stat.color || 'orange') + '-500'} text-xl mr-3 group-hover:scale-110 transition`}>
                                            <i className={`${stat.isBrand ? 'fab' : 'fas'} ${stat.icon}`}></i>
                                        </div>
                                        <div>
                                            <div className="font-bold text-gray-900 text-xl leading-none">{stat.value}</div>
                                            <div className="text-xs text-gray-500 font-medium mt-1">{stat.label}</div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Right: Banner Image (Brands of Tomorrow) */}
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9, x: 50 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="w-1/2 relative"
                        >
                            {/* Floating Elements */}
                            <motion.div 
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl z-20 border border-gray-100 flex items-center gap-3"
                            >
                                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                                    <i className="fas fa-chart-line"></i>
                                </div>
                                <div>
                                    <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Trending</div>
                                    <div className="text-sm font-bold text-gray-900">Top Startup 2025</div>
                                </div>
                            </motion.div>

                            <motion.div 
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="absolute -bottom-6 -left-6 bg-slate-900 text-white p-4 rounded-2xl shadow-xl z-20 border border-slate-800 flex items-center gap-3"
                            >
                                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-orange-400">
                                    <i className="fas fa-award"></i>
                                </div>
                                <div>
                                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Featured on</div>
                                    <div className="text-sm font-bold">JioHotstar</div>
                                </div>
                            </motion.div>

                            <div className="rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative bg-gradient-to-br from-[#2d1a11] via-[#1a0f0a] to-[#0a0a0a] text-white p-12 flex flex-col justify-center items-center text-center h-[460px] border-[12px] border-white ring-1 ring-gray-100 group">
                                <div className="absolute inset-0 opacity-30" style={{ backgroundImage: `url('${s.bannerImage}')` }}></div>
                                <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500 rounded-full blur-[120px] opacity-20 group-hover:opacity-30 transition-opacity duration-700"></div>
                                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full blur-[100px] opacity-10"></div>
                                
                                <div className="relative z-10 w-full flex flex-col items-center">
                                    <motion.div 
                                        initial={{ opacity: 0, y: -20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 }}
                                        className="flex items-center gap-3 mb-8"
                                    >
                                        <span className="font-bold tracking-[0.3em] uppercase text-[10px] text-orange-400">{s.brands[0]?.name}</span>
                                        <span className="text-white/30 font-light text-sm">|</span>
                                        <span className="font-bold tracking-[0.3em] uppercase text-[10px] text-gray-400">{s.brands[1]?.name}</span>
                                    </motion.div>
                                    
                                    <div className="relative mb-6">
                                        <h3 className="text-7xl font-black mb-0 tracking-tighter flex flex-col items-center leading-none">
                                            <span className="flex items-center gap-4">
                                                BRANDS <span className="text-orange-400 font-serif italic font-light text-6xl">of</span>
                                            </span>
                                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50 tracking-[0.15em] mt-2">TOMORROW</span>
                                        </h3>
                                        <div className="absolute -right-12 top-0 bg-orange-600 text-white text-[10px] font-black px-2 py-1 rounded rotate-12 shadow-lg">SEASON 1</div>
                                    </div>
                                    
                                    <p className="text-gray-400 text-sm font-medium max-w-xs mb-10 leading-relaxed">
                                        Witness the journey of India's most promising brands shaping the future of education.
                                    </p>
                                    
                                    <motion.button 
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="group bg-white text-slate-900 pl-2 pr-8 py-2.5 rounded-full font-bold shadow-[0_10px_30px_rgba(255,255,255,0.2)] hover:shadow-orange-500/40 transition-all duration-300 flex items-center gap-4"
                                    >
                                        <div className="bg-orange-600 text-white rounded-full w-12 h-12 flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg">
                                            <i className="fas fa-play ml-1 text-lg"></i>
                                        </div>
                                        <div className="text-left leading-tight">
                                            <div className="text-[10px] uppercase font-black text-gray-400 tracking-wider">Watch Now On</div>
                                            <div className="text-xl font-black text-gray-900">JioHotstar</div>
                                        </div>
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ================= MOBILE/TABLET HERO SECTION (Hidden on Desktop) ================= */}
            <section className="block lg:hidden bg-orange-50 pt-6 pb-8 rounded-b-[2rem] relative overflow-hidden">
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-orange-200 rounded-full blur-3xl opacity-30"></div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-6">
                        <div className="inline-block bg-orange-100 text-orange-700 text-[10px] font-bold px-2 py-0.5 rounded-full mb-2 border border-orange-200">
                            EK SE BADHKAR EK ONLINE UNIVERSITIES
                        </div>
                        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-snug">
                            Compare <span className="text-orange-500">100+</span><br />
                            Online Universities on <span className="text-black">30+ Factors</span>
                        </h1>
                    </div>

                    <div className="flex justify-center items-center gap-1 mb-6 relative md:gap-8">
                        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
                            <div className="bg-white border-2 border-orange-50 rounded-full w-8 h-8 flex items-center justify-center shadow-lg">
                                <span className="text-[10px] font-black text-gray-800 italic">VS</span>
                            </div>
                        </div>

                        <div className="bg-white p-2 md:p-6 rounded-xl shadow-md border border-gray-100 w-[46%] md:w-1/3 text-center transform -rotate-2 mt-4 z-10">
                            <div className="w-8 h-8 md:w-14 md:h-14 bg-gray-100 rounded-full mx-auto mb-1 flex items-center justify-center text-gray-400">
                                <i className="fas fa-question text-sm md:text-2xl"></i>
                            </div>
                            <div className="text-[10px] md:text-base font-bold text-gray-400 uppercase">Ye College</div>
                            <div className="h-0.5 w-6 bg-gray-200 mx-auto mt-1 rounded"></div>
                        </div>

                        <div className="bg-orange-600 p-2 md:p-6 rounded-xl shadow-lg border border-orange-500 w-[46%] md:w-1/3 text-center transform rotate-2 z-10">
                             <div className="w-8 h-8 md:w-14 md:h-14 bg-white/20 rounded-full mx-auto mb-1 flex items-center justify-center text-white">
                                <i className="fas fa-check text-sm md:text-2xl"></i>
                            </div>
                            <div className="text-[10px] md:text-base font-bold text-white uppercase">Woh College</div>
                            <div className="h-0.5 w-6 bg-white/40 mx-auto mt-1 rounded"></div>
                        </div>
                    </div>

                    <div className="flex justify-between items-center bg-white p-3 md:p-4 rounded-xl shadow-sm border border-gray-100 mb-6 md:w-2/3 md:mx-auto">
                        <div className="flex flex-col items-center w-1/3 border-r border-gray-100">
                            <i className="fas fa-user-graduate text-orange-500 mb-1 md:text-lg"></i>
                            <span className="text-xs md:text-sm font-bold">1 Lakh+</span>
                            <span className="text-[9px] md:text-xs text-gray-500">Trusted</span>
                        </div>
                        <div className="flex flex-col items-center w-1/3 border-r border-gray-100">
                            <i className="fas fa-chalkboard-teacher text-orange-500 mb-1 md:text-lg"></i>
                            <span className="text-xs md:text-sm font-bold">500+</span>
                            <span className="text-[9px] md:text-xs text-gray-500">Mentors</span>
                        </div>
                        <div className="flex flex-col items-center w-1/3">
                             <i className="fab fa-google text-green-500 mb-1 md:text-lg"></i>
                            <span className="text-xs md:text-sm font-bold">4.8/5</span>
                            <span className="text-[9px] md:text-xs text-gray-500">Rating</span>
                        </div>
                    </div>

                    <button onClick={onCompareClick} className="w-full md:w-1/2 md:mx-auto bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-orange-200 flex items-center justify-center gap-2 animate-bounce">
                        <i className="fas fa-bolt text-yellow-300"></i>
                        AI-Powered Compare in 2 Mins ✨
                    </button>
                </div>
            </section>
        </>
    );
};

export default Hero;