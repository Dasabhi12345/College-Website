import React, { useEffect } from 'react';

interface PostAdmissionPageProps {
    onBack: () => void;
}

const PostAdmissionPage: React.FC<PostAdmissionPageProps> = ({ onBack }) => {
    useEffect(() => { window.scrollTo(0, 0); }, []);

    const services = [
        { title: "LMS Support", desc: "Trouble accessing your lectures? Raise a ticket instantly.", icon: "fa-laptop-code", color: "text-blue-600" },
        { title: "Exam Assistance", desc: "Guidelines, admit cards, and result queries.", icon: "fa-file-alt", color: "text-purple-600" },
        { title: "Connect with Mentors", desc: "Schedule doubt clearing sessions.", icon: "fa-chalkboard-teacher", color: "text-green-600" },
        { title: "Community Access", desc: "Join exclusive alumni and student groups.", icon: "fa-users", color: "text-orange-600" },
    ];

    return (
        <div className="bg-gray-50 min-h-screen pb-12 font-inter">
            <div className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-[1280px] mx-auto px-4 h-16 flex items-center gap-4">
                    <button onClick={onBack} className="text-gray-600 hover:text-blue-600 transition p-2 rounded-full hover:bg-gray-100">
                        <i className="fas fa-arrow-left text-xl"></i>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900">Post Admission Services</h1>
                </div>
            </div>

            <div className="max-w-[1000px] mx-auto px-4 py-8">
                <div className="bg-blue-900 rounded-2xl p-8 text-white mb-8 flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold mb-2">We are with you till you graduate!</h2>
                        <p className="text-blue-100">Admission Dunia provides dedicated support for all enrolled students.</p>
                    </div>
                    <i className="fas fa-headset text-6xl text-blue-800 opacity-50 hidden md:block"></i>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {services.map((service, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-start gap-4 hover:shadow-md transition cursor-pointer">
                            <div className={`w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-2xl ${service.color}`}>
                                <i className={`fas ${service.icon}`}></i>
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">{service.title}</h3>
                                <p className="text-sm text-gray-500">{service.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="font-bold text-gray-900 mb-4">Raise a Support Ticket</h3>
                    <textarea className="w-full bg-white border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500 h-32 resize-none" placeholder="Describe your issue here..."></textarea>
                    <button className="bg-black text-white font-bold py-2 px-6 rounded-lg mt-4 hover:bg-gray-800 transition">Submit Ticket</button>
                </div>
            </div>
        </div>
    );
};

export default PostAdmissionPage;