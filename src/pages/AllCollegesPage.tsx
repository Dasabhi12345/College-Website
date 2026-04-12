import React, { useState, useEffect, useMemo } from 'react';
import { University, UserActivity } from '../types';

interface AllCollegesPageProps {
    universities: University[];
    onBack: () => void;
    onCollegeClick: (id: string | number) => void;
    onAction: (type: UserActivity['type'], title: string, details?: string) => void;
    onApplyNow: (id: string | number) => void;
    onBrochureDownload: (id: string | number) => void;
}

const AllCollegesPage: React.FC<AllCollegesPageProps> = ({ universities, onBack, onCollegeClick, onAction, onApplyNow, onBrochureDownload }) => {
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    // Filter States
    const [selectedFees, setSelectedFees] = useState<string[]>([]);
    const [selectedRatings, setSelectedRatings] = useState<string[]>([]);
    const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
    const [selectedModes, setSelectedModes] = useState<string[]>([]);
    const [selectedOwnership, setSelectedOwnership] = useState<string[]>([]);
    const [selectedSpecializations, setSelectedSpecializations] = useState<string[]>([]);
    const [selectedExams, setSelectedExams] = useState<string[]>([]);
    const [sortOption, setSortOption] = useState('Featured');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const filteredAndSortedColleges = useMemo(() => {
        let result = [...universities];
        
        // --- Filtering Logic ---
        if (selectedFees.length > 0) {
            result = result.filter(c => {
                const fees = c.feesNumeric || 0;
                if (selectedFees.includes('< 50k') && fees < 50000) return true;
                if (selectedFees.includes('50k - 1.5L') && fees >= 50000 && fees <= 150000) return true;
                if (selectedFees.includes('> 1.5L') && fees > 150000) return true;
                return false;
            });
        }
        if (selectedRatings.length > 0) {
            result = result.filter(c => {
                const r = parseFloat(c.rating);
                if (selectedRatings.includes('> 4.5 Stars') && r >= 4.5) return true;
                if (selectedRatings.includes('> 4.0 Stars') && r >= 4.0) return true;
                if (selectedRatings.includes('> 3.5 Stars') && r >= 3.5) return true;
                return false;
            });
        }
        if (selectedLevels.length > 0) {
            result = result.filter(c => c.courseLevel && selectedLevels.includes(c.courseLevel));
        }
        if (selectedModes.length > 0) {
            result = result.filter(c => c.modeOfStudy && selectedModes.includes(c.modeOfStudy));
        }
        if (selectedOwnership.length > 0) {
            result = result.filter(c => c.ownership && selectedOwnership.includes(c.ownership));
        }
        if (selectedSpecializations.length > 0) {
             result = result.filter(c => c.specialization && c.specialization.some(s => selectedSpecializations.includes(s)));
        }
        if (selectedExams.length > 0) {
            result = result.filter(c => c.examsAccepted && c.examsAccepted.some(e => selectedExams.includes(e)));
        }

        // --- Sorting Logic ---
        if (sortOption === 'Featured') {
            result.sort((a, b) => ((b.featured ? 1 : 0) - (a.featured ? 1 : 0)));
        } else if (sortOption === 'Popularity') {
            result.sort((a, b) => (b.popularityScore || 0) - (a.popularityScore || 0));
        } else if (sortOption === 'Fees: Low to High') {
            result.sort((a, b) => (a.feesNumeric || 0) - (b.feesNumeric || 0));
        } else if (sortOption === 'Rating: High to Low') {
            result.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
        }

        return result;
    }, [universities, selectedRatings, selectedLevels, selectedModes, selectedOwnership, selectedFees, selectedSpecializations, selectedExams, sortOption]);

    const CheckboxGroup = ({ title, options, selected, setSelected }: any) => (
        <div className="mb-6 border-b border-gray-50 pb-4 last:border-0 last:pb-0">
            <h4 className="font-bold text-gray-800 text-sm mb-3">{title}</h4>
            <div className="space-y-2">
                {options.map((opt: string) => (
                    <label key={opt} className="flex items-center gap-2 cursor-pointer group">
                        <input 
                            type="checkbox" 
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4 bg-white accent-blue-600 flex-shrink-0"
                            checked={selected.includes(opt)}
                            onChange={(e) => {
                                if(e.target.checked) setSelected([...selected, opt]);
                                else setSelected(selected.filter((item: string) => item !== opt));
                            }}
                        />
                        <span className="text-sm text-gray-600 group-hover:text-blue-600 break-words">{opt}</span>
                    </label>
                ))}
            </div>
        </div>
    );

    return (
        <div className="bg-gray-50 min-h-screen pb-12">
            <div className="bg-white shadow-sm sticky top-[64px] lg:top-[72px] z-40 transition-all duration-300 border-t border-gray-100">
                <div className="max-w-[1280px] mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button onClick={onBack} className="text-gray-600 hover:text-blue-600 transition p-2 rounded-full hover:bg-gray-100">
                            <i className="fas fa-arrow-left text-xl"></i>
                        </button>
                        <h1 className="text-xl font-bold text-gray-900 hidden md:block">All Colleges & Universities</h1>
                        <h1 className="text-lg font-bold text-gray-900 md:hidden">Universities</h1>
                    </div>
                    
                    <button 
                        onClick={() => setIsFilterOpen(true)}
                        className="lg:hidden flex items-center gap-2 text-sm font-bold text-blue-600 bg-blue-50 px-4 py-2 rounded-full"
                    >
                        <i className="fas fa-filter"></i> Filter & Sort
                    </button>
                </div>
            </div>

            <div className="max-w-[1280px] mx-auto px-4 py-8">
                <div className="flex flex-col lg:flex-row gap-8 items-start relative">
                    {/* Filters Sidebar */}
                    <aside className={`fixed inset-0 z-[60] bg-white lg:z-30 lg:bg-transparent lg:static lg:block lg:w-72 lg:shrink-0 lg:sticky lg:top-[150px] flex flex-col transition-transform duration-300 ${isFilterOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} lg:max-h-[calc(100vh-160px)] lg:overflow-y-auto no-scrollbar shadow-xl lg:shadow-none`}>
                         <div className="p-5 border-b lg:border-none border-gray-100">
                             <div className="flex justify-between items-center mb-6 lg:hidden">
                                <h3 className="font-bold text-lg">Filters</h3>
                                <button onClick={() => setIsFilterOpen(false)}><i className="fas fa-times text-xl"></i></button>
                             </div>
                             
                             <div className="lg:bg-white lg:p-5 lg:rounded-xl lg:border lg:border-gray-200">
                                <CheckboxGroup title="Course Level" options={['UG', 'PG', 'Diploma', 'Doctorate']} selected={selectedLevels} setSelected={setSelectedLevels} />
                                <CheckboxGroup title="Mode of Study" options={['Online', 'Distance', 'Regular', 'Part Time']} selected={selectedModes} setSelected={setSelectedModes} />
                                <CheckboxGroup title="Ownership" options={['Government', 'Private']} selected={selectedOwnership} setSelected={setSelectedOwnership} />
                                <CheckboxGroup title="Total Fees" options={['< 50k', '50k - 1.5L', '> 1.5L']} selected={selectedFees} setSelected={setSelectedFees} />
                                <CheckboxGroup title="Student Rating" options={['> 4.5 Stars', '> 4.0 Stars', '> 3.5 Stars']} selected={selectedRatings} setSelected={setSelectedRatings} />
                                <CheckboxGroup title="Specialization" options={['Marketing', 'Finance', 'HR', 'Business Analytics', 'Cloud Computing', 'AI']} selected={selectedSpecializations} setSelected={setSelectedSpecializations} />
                                <CheckboxGroup title="Exam Accepted" options={['CAT', 'GMAT', 'CUCET', 'None']} selected={selectedExams} setSelected={setSelectedExams} />
                             </div>

                             <div className="lg:hidden mt-4">
                                <button onClick={() => setIsFilterOpen(false)} className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg">Apply Filters</button>
                             </div>
                         </div>
                    </aside>

                    {/* MAIN CONTENT */}
                    <main className="flex-1 min-w-0">
                         {/* Sorting Bar */}
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-6 flex flex-col sm:flex-row justify-between items-center gap-4 relative z-20">
                            <p className="text-sm text-gray-600 font-medium">Showing <span className="font-bold text-gray-900">{filteredAndSortedColleges.length}</span> Universities</p>
                            
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-500 hidden sm:inline">Sort By:</span>
                                <select 
                                    className="bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2 outline-none font-medium"
                                    value={sortOption}
                                    onChange={(e) => setSortOption(e.target.value)}
                                >
                                    <option>Featured</option>
                                    <option>Popularity</option>
                                    <option>Fees: Low to High</option>
                                    <option>Rating: High to Low</option>
                                </select>
                            </div>
                        </div>

                        {/* College List */}
                        <div className="space-y-6 relative z-10">
                            {filteredAndSortedColleges.map(uni => (
                                <div key={uni.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition group flex flex-col md:flex-row">
                                    <div className="w-full md:w-64 h-48 md:h-auto relative flex-shrink-0 cursor-pointer" onClick={() => onCollegeClick(uni.id)}>
                                        <img src={uni.imageUrl || null} alt={uni.name} className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition"></div>
                                        <div className="absolute bottom-3 left-3 bg-white rounded p-1 shadow-sm">
                                            {uni.logoUrl ? <img src={uni.logoUrl || null} className="w-10 h-10 object-contain" /> : <div className={`w-10 h-10 flex items-center justify-center font-bold ${uni.color} bg-gray-50`}>{uni.shortName}</div>}
                                        </div>
                                        {uni.featured && (
                                            <div className="absolute top-3 left-3 bg-yellow-400 text-yellow-900 text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">FEATURED</div>
                                        )}
                                    </div>

                                    <div className="p-5 flex-1 flex flex-col">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h3 className="text-lg font-bold text-gray-900 leading-tight group-hover:text-blue-600 transition cursor-pointer" onClick={() => onCollegeClick(uni.id)}>{uni.fullTitle}</h3>
                                                <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                                    <i className="fas fa-map-marker-alt text-gray-400"></i> {uni.location}
                                                    <span className="mx-1">•</span>
                                                    <span>{uni.accreditation}</span>
                                                    <span className="mx-1">•</span>
                                                    <span className="font-semibold text-gray-600">{uni.ownership}</span>
                                                </p>
                                            </div>
                                            <div className="text-right flex-shrink-0">
                                                <div className="flex items-center justify-end text-orange-500 text-sm font-bold gap-1 bg-orange-50 px-2 py-1 rounded border border-orange-100">{uni.rating} <i className="fas fa-star text-xs"></i></div>
                                                <div className="text-[10px] text-gray-400 mt-1">{uni.reviews} Reviews</div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4 my-3 text-sm">
                                            <div>
                                                <span className="block text-[10px] text-gray-400 uppercase font-bold">Total Fees</span>
                                                <span className="font-bold text-blue-600">{uni.fees}</span>
                                            </div>
                                            <div className="w-px h-8 bg-gray-100"></div>
                                            <div>
                                                <span className="block text-[10px] text-gray-400 uppercase font-bold">Course</span>
                                                <span className="font-bold text-gray-700">{uni.courseLevel}</span>
                                            </div>
                                            <div className="w-px h-8 bg-gray-100"></div>
                                            <div>
                                                <span className="block text-[10px] text-gray-400 uppercase font-bold">Mode</span>
                                                <span className="font-bold text-gray-700">{uni.modeOfStudy}</span>
                                            </div>
                                        </div>

                                        <div className="mt-auto flex flex-wrap gap-2 justify-between items-center pt-3 border-t border-gray-50">
                                            <div className="flex flex-wrap gap-2">
                                                {uni.specialization && uni.specialization.slice(0, 3).map((spec, i) => (
                                                    <span key={i} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-1 rounded border border-gray-200">{spec}</span>
                                                ))}
                                                {uni.specialization && uni.specialization.length > 3 && <span className="text-[10px] text-gray-400 px-1 py-1">+{uni.specialization.length - 3} more</span>}
                                            </div>
                                            <div className="flex gap-3 w-full md:w-auto mt-3 md:mt-0">
                                                <button 
                                                    onClick={() => onBrochureDownload(uni.id)}
                                                    className="flex-1 md:flex-none border border-blue-600 text-blue-600 hover:bg-blue-50 text-xs font-bold px-4 py-2 rounded transition"
                                                >
                                                    <i className="fas fa-download mr-1"></i> Brochure
                                                </button>
                                                <button 
                                                    onClick={() => onApplyNow(uni.id)}
                                                    className="flex-1 md:flex-none bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-6 py-2 rounded transition shadow-md shadow-blue-200"
                                                >
                                                    Apply Now
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default AllCollegesPage;