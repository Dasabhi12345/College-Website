import React, { useState, useRef } from 'react';
import { CourseCategory, Course, SiteSettings } from '../types';

interface CourseSectionProps {
    settings?: SiteSettings;
}

const defaultCoursesData: Record<CourseCategory, Course[]> = {
    "PG Courses": [
        { title: "Online MBA", subtitle: "80+ Specializations", icon: "fa-graduation-cap", color: "text-blue-600", bg: "bg-blue-50", count: 37 },
        { title: "1 Year MBA", subtitle: "12-24 Months", icon: "fa-briefcase", color: "text-purple-600", bg: "bg-purple-50", count: 10 },
        { title: "Distance MBA", subtitle: "Flexible Learning", icon: "fa-globe", color: "text-orange-600", bg: "bg-orange-50", count: 15 },
        { title: "Online MCA", subtitle: "IT & Software", icon: "fa-laptop-code", color: "text-indigo-600", bg: "bg-indigo-50", count: 14 },
        { title: "M.Tech", subtitle: "Engineering", icon: "fa-cogs", color: "text-red-600", bg: "bg-red-50", count: 2 },
        { title: "Online M.Sc", subtitle: "Science", icon: "fa-flask", color: "text-yellow-600", bg: "bg-yellow-50", count: 5 },
        { title: "Online MA", subtitle: "Arts & Humanities", icon: "fa-book-open", color: "text-pink-600", bg: "bg-pink-50", count: 12 },
        { title: "Online M.Com", subtitle: "Commerce", icon: "fa-chart-line", color: "text-green-600", bg: "bg-green-50", count: 8 }
    ],
    "Executive Education": [
        { title: "Executive MBA", subtitle: "For Professionals", icon: "fa-user-tie", color: "text-teal-600", bg: "bg-teal-50", count: 13 },
        { title: "Global MBA", subtitle: "International", icon: "fa-globe-americas", color: "text-blue-600", bg: "bg-blue-50", count: 4 },
        { title: "Management Prog", subtitle: "Leadership", icon: "fa-users-cog", color: "text-purple-600", bg: "bg-purple-50", count: 6 },
        { title: "Certifications", subtitle: "Short Term", icon: "fa-certificate", color: "text-orange-600", bg: "bg-orange-50", count: 20 }
    ],
    "Doctorate/Ph.D.": [
        { title: "Online DBA", subtitle: "Business Admin", icon: "fa-user-graduate", color: "text-indigo-600", bg: "bg-indigo-50", count: 5 },
        { title: "Ph.D in Mgmt", subtitle: "Research", icon: "fa-search", color: "text-red-600", bg: "bg-red-50", count: 3 },
        { title: "Int. Doctorate", subtitle: "Global", icon: "fa-passport", color: "text-green-600", bg: "bg-green-50", count: 2 }
    ],
    "UG Courses": [
        { title: "Online BBA", subtitle: "Management", icon: "fa-briefcase", color: "text-blue-600", bg: "bg-blue-50", count: 25 },
        { title: "Online BCA", subtitle: "Computer App", icon: "fa-desktop", color: "text-purple-600", bg: "bg-purple-50", count: 18 },
        { title: "Online B.Com", subtitle: "Commerce", icon: "fa-calculator", color: "text-orange-600", bg: "bg-orange-50", count: 12 },
        { title: "Online BA", subtitle: "Arts", icon: "fa-palette", color: "text-pink-600", bg: "bg-pink-50", count: 20 }
    ],
    "Job Guarantee": [
        { title: "Full Stack Dev", subtitle: "100% Placement", icon: "fa-code", color: "text-gray-800", bg: "bg-gray-100", count: 5 },
        { title: "Data Science", subtitle: "High Salary", icon: "fa-database", color: "text-blue-600", bg: "bg-blue-50", count: 4 },
        { title: "Digital Mktg", subtitle: "Trending", icon: "fa-bullhorn", color: "text-red-600", bg: "bg-red-50", count: 6 }
    ],
    "Study Abroad": [
        { title: "MS Abroad", subtitle: "USA, UK, Canada", icon: "fa-plane", color: "text-blue-600", bg: "bg-blue-50", count: 50 },
        { title: "Global MBA", subtitle: "Top Ranked", icon: "fa-globe", color: "text-green-600", bg: "bg-green-50", count: 30 }
    ]
};

const CourseSection: React.FC<CourseSectionProps> = ({ settings }) => {
    const coursesData = settings?.coursesData || defaultCoursesData;
    const [activeCategory, setActiveCategory] = useState<CourseCategory>(Object.keys(coursesData)[0] as CourseCategory);

    // Scroll logic state for tabs
    const tabsRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);

    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        setStartX(e.pageX - (tabsRef.current?.offsetLeft || 0));
        setScrollLeft(tabsRef.current?.scrollLeft || 0);
    };

    const handleMouseLeave = () => {
        setIsDragging(false);
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - (tabsRef.current?.offsetLeft || 0);
        const walk = (x - startX) * 2; 
        if (tabsRef.current) {
            tabsRef.current.scrollLeft = scrollLeft - walk;
        }
    };

    return (
        <div className="max-w-[1280px] w-full mx-auto px-4 py-8">
            <div className="flex flex-col lg:flex-row gap-8">
                
                {/* Left Sidebar (Desktop Only) */}
                <aside className="hidden lg:block w-64 flex-shrink-0">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden sticky top-24">
                        <div className="p-4 bg-orange-600 text-white font-bold text-lg">Explore Programs</div>
                        <nav className="flex flex-col text-sm">
                            {Object.keys(coursesData).map((cat) => (
                                <button 
                                    key={cat}
                                    onClick={() => setActiveCategory(cat as CourseCategory)}
                                    className={`group px-5 py-4 border-l-4 w-full text-left ${activeCategory === cat ? 'border-orange-600 bg-orange-50 text-orange-700 font-semibold' : 'border-transparent hover:bg-gray-50 text-gray-700 hover:text-orange-700 transition'} flex justify-between items-center`}
                                >
                                    <div>
                                        {cat}
                                        <span className={`text-xs block ${activeCategory === cat ? 'text-orange-500' : 'text-gray-400 group-hover:text-orange-400'} font-normal mt-0.5`}>Explore Programs</span>
                                    </div>
                                    {activeCategory === cat && <i className="fas fa-chevron-right text-xs"></i>}
                                </button>
                            ))}
                        </nav>
                    </div>
                </aside>

                {/* Mobile/Tablet Horizontal Categories */}
                <div 
                    ref={tabsRef}
                    className={`lg:hidden overflow-x-auto no-scrollbar pb-4 sticky top-[60px] bg-gray-50 z-30 pt-2 -mx-4 px-4 ${isDragging ? 'cursor-grabbing' : 'cursor-grab'} select-none`}
                    onMouseDown={handleMouseDown}
                    onMouseLeave={handleMouseLeave}
                    onMouseUp={handleMouseUp}
                    onMouseMove={handleMouseMove}
                >
                    <div className="flex space-x-3 w-max">
                        {Object.keys(coursesData).map((cat) => (
                            <button 
                                key={cat}
                                onClick={() => setActiveCategory(cat as CourseCategory)}
                                className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border ${activeCategory === cat ? 'bg-orange-600 text-white border-orange-600 shadow-md font-bold' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Main Course Grid */}
                <main className="flex-1">
                    <div className="flex justify-between items-end mb-6 border-b border-gray-100 pb-2">
                        <div>
                            <h2 className="text-xl md:text-2xl font-bold text-gray-900">{activeCategory}</h2>
                            <p className="text-sm text-gray-500 mt-1">Explore top ranked online universities</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                        {coursesData[activeCategory].map((course, idx) => (
                            <div key={idx} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition text-center group cursor-pointer relative overflow-hidden flex flex-col items-center h-full">
                                <div className="absolute top-2 right-2 bg-green-50 text-green-700 text-[10px] px-2 py-0.5 rounded font-bold border border-green-100 uppercase tracking-wide">Trending</div>
                                <div className={`w-14 h-14 ${course.bg} rounded-full flex items-center justify-center mb-4 ${course.color} text-2xl group-hover:scale-110 transition duration-300`}>
                                    <i className={`fas ${course.icon}`}></i>
                                </div>
                                <h3 className="font-bold text-gray-900 text-sm md:text-base mb-1">{course.title}</h3>
                                <p className="text-xs text-gray-500 mb-4 font-medium">{course.subtitle}</p>
                                <button className="w-full bg-orange-600 text-white text-[10px] md:text-xs py-2 md:py-2.5 rounded-lg hover:bg-orange-700 font-bold tracking-wide transition shadow-sm mt-auto uppercase">COMPARE {course.count} NOW</button>
                            </div>
                        ))}
                    </div>
                    
                    <div className="mt-8 text-center">
                         <button className="text-orange-600 font-bold text-sm hover:underline flex items-center justify-center mx-auto bg-orange-50 px-6 py-2 rounded-full hover:bg-orange-100 transition">
                            VIEW ALL COURSES <i className="fas fa-arrow-right ml-2"></i>
                        </button>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default CourseSection;