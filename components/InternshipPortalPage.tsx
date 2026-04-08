import React, { useEffect } from 'react';

interface InternshipPortalPageProps {
    onBack: () => void;
}

const InternshipPortalPage: React.FC<InternshipPortalPageProps> = ({ onBack }) => {
    useEffect(() => { window.scrollTo(0, 0); }, []);

    const internships = [
        { id: 1, role: "Social Media Intern", company: "Nykaa", location: "Remote", stipend: "₹ 10k/month", duration: "3 Months", posted: "1 day ago" },
        { id: 2, role: "Web Development Intern", company: "TechMahindra", location: "Pune", stipend: "₹ 15k/month", duration: "6 Months", posted: "2 days ago" },
        { id: 3, role: "Content Writing Intern", company: "Admission Dunia", location: "Noida", stipend: "₹ 12k/month", duration: "3 Months", posted: "Just now" },
        { id: 4, role: "Graphic Design Intern", company: "Swiggy", location: "Bangalore", stipend: "₹ 8-12k/month", duration: "2 Months", posted: "5 days ago" },
    ];

    return (
        <div className="bg-gray-50 min-h-screen pb-12 font-inter">
            <div className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-[1280px] mx-auto px-4 h-16 flex items-center gap-4">
                    <button onClick={onBack} className="text-gray-600 hover:text-blue-600 transition p-2 rounded-full hover:bg-gray-100">
                        <i className="fas fa-arrow-left text-xl"></i>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900">Internship Portal</h1>
                </div>
            </div>

            <div className="max-w-[1000px] mx-auto px-4 py-8">
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-8 text-center text-white mb-8">
                    <h2 className="text-2xl md:text-3xl font-bold mb-2">Kickstart Your Career</h2>
                    <p className="text-purple-100 mb-6">Find internships that matter. Gain experience while you learn.</p>
                    <div className="bg-white/10 backdrop-blur-md p-2 rounded-lg max-w-xl mx-auto flex gap-2 border border-white/20">
                        <input type="text" placeholder="Search by Category (e.g. Marketing, IT)" className="bg-transparent w-full px-4 py-2 outline-none text-white placeholder-purple-200 border-none focus:ring-0" />
                        <button className="bg-white text-purple-600 font-bold py-2 px-6 rounded-md transition hover:bg-gray-100">Search</button>
                    </div>
                </div>

                <div className="space-y-4">
                    <h3 className="font-bold text-gray-800 text-lg mb-4">Latest Internships</h3>
                    {internships.map(internship => (
                        <div key={internship.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center text-xl font-bold text-purple-600">
                                    {internship.company[0]}
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 text-lg">{internship.role}</h4>
                                    <p className="text-gray-600">{internship.company}</p>
                                    <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-500">
                                        <span className="bg-gray-100 px-2 py-1 rounded"><i className="fas fa-map-marker-alt mr-1"></i> {internship.location}</span>
                                        <span className="bg-gray-100 px-2 py-1 rounded"><i className="fas fa-money-bill mr-1"></i> {internship.stipend}</span>
                                        <span className="bg-gray-100 px-2 py-1 rounded"><i className="fas fa-clock mr-1"></i> {internship.duration}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col items-end gap-2 w-full md:w-auto">
                                <button className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded-lg transition w-full md:w-auto">Apply</button>
                                <span className="text-xs text-gray-400">{internship.posted}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default InternshipPortalPage;