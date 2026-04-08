import React, { useState, useEffect } from 'react';

import { SiteSettings, SliderItem } from '../types';

interface SliderSectionProps {
    onCompareClick: () => void;
    settings?: SiteSettings;
}

const SliderSection: React.FC<SliderSectionProps> = ({ onCompareClick, settings }) => {
    const defaultSlides: SliderItem[] = [
        { id: 1, title: "BRANDS of TOMORROW", subtitle: "Watch on JioHotstar", buttonText: "Watch Now", bgGradient: "from-gray-900 via-orange-900 to-gray-800", icon: "fa-play-circle" },
        { id: 2, title: "Secure Your Future with 100% Placement Support", badge: "JOB GUARANTEE", bgGradient: "from-green-800 to-emerald-600" },
        { id: 3, title: "Confused? Compare in 2 Mins!", buttonText: "Start AI Comparison", bgGradient: "from-orange-600 to-amber-500", icon: "fa-bolt" },
        { id: 4, title: "Talk to Experts, Not Salespeople", buttonText: "Book Free Call", bgGradient: "from-purple-900 via-indigo-800 to-blue-900", icon: "fa-user-tie" },
        { id: 5, title: "₹20 CRORE Admission Dunia Subsidy Announced", subtitle: "Check Eligibility", buttonText: "Check Now", bgGradient: "from-red-700 to-rose-600" }
    ];

    const slides = settings?.sliderItems || defaultSlides;
    const [currentSlide, setCurrentSlide] = useState(0);
    const totalSlides = slides.length;

    useEffect(() => {
        if (totalSlides === 0) return;
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % totalSlides);
        }, 5000);
        return () => clearInterval(interval);
    }, [totalSlides]);

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % totalSlides);
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);

    return (
        <section className="relative bg-gray-50 pt-4 pb-8 md:pt-8 md:pb-12 overflow-hidden border-t border-gray-100">
            <div className="max-w-[1280px] w-full mx-auto px-4">
                <div className="relative rounded-2xl overflow-hidden shadow-xl h-64 md:h-[400px] group select-none">
                    <div className="flex h-full transition-transform duration-500 ease-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                        
                        {slides.map((slide) => (
                            <div key={slide.id} className={`min-w-full h-full bg-gradient-to-r ${slide.bgGradient} text-white flex items-center justify-center p-6 relative overflow-hidden`}>
                                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')" }}></div>
                                {slide.image && <img src={slide.image} className="absolute inset-0 w-full h-full object-cover opacity-20" alt="" />}
                                
                                <div className="relative z-10 text-center max-w-2xl px-4">
                                    {slide.badge && (
                                        <span className="bg-white/20 backdrop-blur-sm text-white text-[10px] md:text-xs font-bold px-3 py-1 rounded-full mb-4 inline-block border border-white/30 uppercase tracking-widest">
                                            {slide.badge}
                                        </span>
                                    )}
                                    <h2 className="text-2xl md:text-5xl font-black mb-2 leading-tight drop-shadow-lg" dangerouslySetInnerHTML={{ __html: slide.title }}></h2>
                                    {slide.subtitle && <p className="text-sm md:text-xl text-white/80 mb-6 font-medium">{slide.subtitle}</p>}
                                    
                                    {slide.buttonText && (
                                        <button 
                                            onClick={() => {
                                                if (slide.buttonText?.includes('Compare')) onCompareClick();
                                                else if (slide.buttonLink) window.location.href = slide.buttonLink;
                                            }}
                                            className="bg-white text-gray-900 px-8 py-2.5 rounded-full font-bold shadow-lg hover:scale-105 transition flex items-center gap-2 mx-auto text-sm md:text-base"
                                        >
                                            {slide.icon && <i className={`fas ${slide.icon} text-orange-600`}></i>}
                                            {slide.buttonText}
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}

                    </div>

                    {/* Controls */}
                    <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white text-white hover:text-gray-800 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 z-20">
                        <i className="fas fa-chevron-left"></i>
                    </button>
                    <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white text-white hover:text-gray-800 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 z-20">
                        <i className="fas fa-chevron-right"></i>
                    </button>

                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                        {[...Array(totalSlides)].map((_, i) => (
                            <button 
                                key={i} 
                                onClick={() => setCurrentSlide(i)}
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${i === currentSlide ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/80'}`}
                            ></button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SliderSection;