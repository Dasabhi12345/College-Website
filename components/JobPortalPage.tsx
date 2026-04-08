import React, { useEffect } from 'react';
import { UserActivity } from '../types';

interface JobPortalPageProps {
    onBack: () => void;
    onAction: (type: UserActivity['type'], title: string, details?: string) => void;
}

const JobPortalPage: React.FC<JobPortalPageProps> = ({ onBack, onAction }) => {
    useEffect(() => { window.scrollTo(0, 0); }, []);

    const jobs = [
        { id: 1, role: "Business Development Manager", company: "HDFC Bank", location: "Mumbai (Hybrid)", salary: "₹ 8-12 LPA", type: "Full Time", posted: "2 days ago" },
        { id: 2, role: "Digital Marketing Specialist", company: "Zomato", location: "Gurgaon", salary: "₹ 6-9 LPA", type: "Full Time", posted: "1 day ago" },
        { id: 3, role: "HR Executive", company: "Tata Consultancy Services", location: "Bangalore", salary: "₹ 4-6 LPA", type: "Remote", posted: "Just now" },
        { id: 4, role: "Data Analyst", company: "Accenture", location: "Hyderabad", salary: "₹ 7-10 LPA", type: "Full Time", posted: "3 days ago" },
        { id: 5, role: "Sales Associate", company: "Byju's", location: "Delhi NCR", salary: "₹ 5-8 LPA", type: "Field Sales", posted: "5 days ago" },
    ];

    return (
        <div className="bg-gray-50 min-h-screen pb-12 font-inter">
            {/* Header */}
            <div className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-[1280px] mx-auto px-4 h-16 flex items-center gap-4">
                    <button onClick={onBack} className="text-gray-600 hover:text-blue-600 transition p-2 rounded-full hover:bg-gray-100">
                        <i className="fas fa-arrow-left text-xl"></i>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900">Job Portal</h1>
                </div>
            </div>

            <div className="max-w-[1000px] mx-auto px-4 py-8">
                {/* Search Banner */}
                <div className="bg-blue-900 rounded-2xl p-8 text-center text-white mb-8 relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-2xl md:text-3xl font-bold mb-4">Find Your Dream Job</h2>
                        <div className="bg-white p-2 rounded-lg max-w-2xl mx-auto flex flex-col md:flex-row gap-2">
                            <div className="flex-1 flex items-center px-4 border-b md:border-b-0 md:border-r border-gray-200">
                                <i className="fas fa-search text-gray-400 mr-3"></i>
                                <input type="text" placeholder="Job title or keywords" className="w-full py-2 outline-none text-gray-800 bg-transparent border-none focus:ring-0" />
                            </div>
                            <div className="flex-1 flex items-center px-4">
                                <i className="fas fa-map-marker-alt text-gray-400 mr-3"></i>
                                <input type="text" placeholder="Location" className="w-full py-2 outline-none text-gray-800 bg-transparent border-none focus:ring-0" />
                            </div>
                            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-8 rounded-md transition">
                                Search
                            </button>
                        </div>
                    </div>
                    <div className="absolute inset-0 bg-blue-800 opacity-50" style={{backgroundImage: "radial-gradient(#4b5563 1px, transparent 1px)", backgroundSize: "20px 20px"}}></div>
                </div>

                {/* Job Listings */}
                <div className="space-y-4">
                    <h3 className="font-bold text-gray-800 text-lg mb-4">Recommended Jobs</h3>
                    {jobs.map(job => (
                        <div key={job.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-xl font-bold text-blue-900">
                                    {job.company[0]}
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 text-lg">{job.role}</h4>
                                    <p className="text-gray-600">{job.company}</p>
                                    <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-500">
                                        <span className="bg-gray-100 px-2 py-1 rounded"><i className="fas fa-map-marker-alt mr-1"></i> {job.location}</span>
                                        <span className="bg-gray-100 px-2 py-1 rounded"><i className="fas fa-wallet mr-1"></i> {job.salary}</span>
                                        <span className="bg-gray-100 px-2 py-1 rounded"><i className="fas fa-briefcase mr-1"></i> {job.type}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col items-end gap-2 w-full md:w-auto">
                                <button 
                                    onClick={() => onAction('job_application', `Applied for ${job.role}`, `at ${job.company}`)}
                                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition w-full md:w-auto"
                                >
                                    Apply Now
                                </button>
                                <span className="text-xs text-gray-400">{job.posted}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default JobPortalPage;