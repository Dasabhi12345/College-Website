import React, { useState, useEffect } from 'react';
import { User, Mentor, UserActivity, UserRole } from '../types';
import RichTextEditor from '../components/RichTextEditor';

interface MentorDashboardProps {
    user: User;
    mentors: Mentor[];
    activities: UserActivity[];
    onEditMentor: (mentor: Mentor) => void;
    onUpdateUser: (user: User) => void;
    onUpdateActivity: (activity: UserActivity) => void;
    onLogout: () => void;
    onBack: () => void;
}

const MentorDashboard: React.FC<MentorDashboardProps> = ({ 
    user, 
    mentors, 
    activities, 
    onEditMentor, 
    onUpdateUser,
    onUpdateActivity,
    onLogout,
    onBack 
}) => {
    const [activeTab, setActiveTab] = useState<'consultations' | 'profile' | 'security'>('consultations');
    const [mentorProfile, setMentorProfile] = useState<Mentor | null>(null);
    const [profileForm, setProfileForm] = useState<Partial<Mentor>>({});
    const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });
    const [message, setMessage] = useState<{ text: string, type: 'success' | 'error' } | null>(null);
    const [editingConsultation, setEditingConsultation] = useState<UserActivity | null>(null);
    const [editForm, setEditForm] = useState({ date: '', time: '', status: '' as UserActivity['status'] });

    useEffect(() => {
        const mentor = mentors.find(m => m.id.toString() === user.mentorId?.toString() || m.name === user.name);
        if (mentor) {
            setMentorProfile(mentor);
            setProfileForm(mentor);
        }
    }, [user, mentors]);

    const handleProfileSave = () => {
        if (mentorProfile && profileForm) {
            const updatedMentor = { ...mentorProfile, ...profileForm } as Mentor;
            onEditMentor(updatedMentor);
            
            // Also update user profile name/avatar if they changed
            if (profileForm.name || profileForm.image) {
                onUpdateUser({
                    ...user,
                    name: profileForm.name || user.name,
                    avatar: profileForm.image || user.avatar
                });
            }
            
            setMessage({ text: 'Profile updated successfully!', type: 'success' });
            setTimeout(() => setMessage(null), 3000);
        }
    };

    const handlePasswordReset = (e: React.FormEvent) => {
        e.preventDefault();
        if (passwordForm.new !== passwordForm.confirm) {
            setMessage({ text: 'Passwords do not match!', type: 'error' });
            return;
        }
        // In a real app, we'd call an API here
        setMessage({ text: 'Password reset successfully!', type: 'success' });
        setPasswordForm({ current: '', new: '', confirm: '' });
        setTimeout(() => setMessage(null), 3000);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfileForm(prev => ({ ...prev, image: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const mentorConsultations = activities.filter(activity => 
        activity.type === 'consultation' && 
        ((activity.title || '').toLowerCase().includes((user.name || '').toLowerCase()) || 
         (mentorProfile && (activity.title || '').toLowerCase().includes((mentorProfile.name || '').toLowerCase())))
    );

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                            <i className="fas fa-arrow-left text-gray-600"></i>
                        </button>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-orange-200">
                                <i className="fas fa-user-graduate"></i>
                            </div>
                            <div>
                                <h1 className="text-lg font-black text-slate-900 tracking-tight">Mentor Dashboard</h1>
                                <p className="text-[10px] text-orange-600 font-bold uppercase tracking-widest">Personal Workspace</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex flex-col items-end">
                            <span className="text-sm font-bold text-slate-900">{user.name}</span>
                            <span className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Expert Mentor</span>
                        </div>
                        <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-xl object-cover border-2 border-white shadow-sm" />
                    </div>
                </div>
            </header>

            <div className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar */}
                    <aside className="w-full lg:w-64 space-y-2">
                        <button 
                            onClick={() => setActiveTab('consultations')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                                activeTab === 'consultations' ? 'bg-orange-600 text-white shadow-lg shadow-orange-200' : 'text-gray-500 hover:bg-white hover:text-orange-600'
                            }`}
                        >
                            <i className="fas fa-calendar-check"></i>
                            My Consultations
                        </button>
                        <button 
                            onClick={() => setActiveTab('profile')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                                activeTab === 'profile' ? 'bg-orange-600 text-white shadow-lg shadow-orange-200' : 'text-gray-500 hover:bg-white hover:text-orange-600'
                            }`}
                        >
                            <i className="fas fa-user-edit"></i>
                            Edit Profile
                        </button>
                        <button 
                            onClick={() => setActiveTab('security')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                                activeTab === 'security' ? 'bg-orange-600 text-white shadow-lg shadow-orange-200' : 'text-gray-500 hover:bg-white hover:text-orange-600'
                            }`}
                        >
                            <i className="fas fa-shield-alt"></i>
                            Security
                        </button>
                        <div className="pt-4 mt-4 border-t border-gray-100">
                            <button 
                                onClick={onLogout}
                                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 transition-all"
                            >
                                <i className="fas fa-sign-out-alt"></i>
                                Logout
                            </button>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="flex-1 min-w-0">
                        {message && (
                            <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 animate-slideDown ${
                                message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'
                            }`}>
                                <i className={`fas ${message.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
                                <span className="text-sm font-bold">{message.text}</span>
                            </div>
                        )}

                        {activeTab === 'consultations' && (
                            <div className="space-y-6 animate-fadeIn">
                                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                                    <h2 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3">
                                        <i className="fas fa-calendar-alt text-orange-600"></i>
                                        Upcoming Consultations
                                    </h2>
                                    
                                    <div className="space-y-4">
                                        {mentorConsultations.length > 0 ? (
                                            mentorConsultations.map(consultation => {
                                                let details: any = {};
                                                try {
                                                    details = JSON.parse(consultation.details || '{}');
                                                } catch (e) {}

                                                return (
                                                    <div key={consultation.id} className="p-4 border border-gray-100 rounded-2xl hover:border-orange-200 hover:bg-orange-50/30 transition-all group">
                                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                                            <div className="flex items-center gap-4">
                                                                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-gray-100 shadow-sm group-hover:scale-110 transition-transform">
                                                                    <i className={`fas ${details.mode === 'Video Call' ? 'fa-video text-blue-500' : 'fa-phone-alt text-green-500'}`}></i>
                                                                </div>
                                                                <div>
                                                                    <h3 className="font-bold text-slate-900">{consultation.userName}</h3>
                                                                    <p className="text-xs text-gray-500">{consultation.userEmail} • {consultation.userPhone}</p>
                                                                </div>
                                                            </div>
                                                            <div className="flex flex-wrap items-center gap-3">
                                                                <div className="px-3 py-1.5 bg-white rounded-lg border border-gray-100 text-[10px] font-bold uppercase tracking-wider text-gray-600 flex items-center gap-2">
                                                                    <i className="far fa-calendar"></i>
                                                                    {details.date}
                                                                </div>
                                                                <div className="px-3 py-1.5 bg-white rounded-lg border border-gray-100 text-[10px] font-bold uppercase tracking-wider text-gray-600 flex items-center gap-2">
                                                                    <i className="far fa-clock"></i>
                                                                    {details.time}
                                                                </div>
                                                                <span className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                                                                    consultation.status === 'Completed' ? 'bg-green-100 text-green-700' : 
                                                                    consultation.status === 'Approved' ? 'bg-blue-100 text-blue-700' :
                                                                    consultation.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                                                                    'bg-orange-100 text-orange-700'
                                                                }`}>
                                                                    {consultation.status}
                                                                </span>
                                                                <button 
                                                                    onClick={() => {
                                                                        setEditingConsultation(consultation);
                                                                        setEditForm({ 
                                                                            date: details.date || '', 
                                                                            time: details.time || '', 
                                                                            status: consultation.status 
                                                                        });
                                                                    }}
                                                                    className="p-2 hover:bg-white rounded-lg text-gray-400 hover:text-orange-600 transition-colors"
                                                                    title="Manage Booking"
                                                                >
                                                                    <i className="fas fa-edit"></i>
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })
                                        ) : (
                                            <div className="text-center py-12 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                                                <i className="fas fa-calendar-times text-4xl text-gray-200 mb-4"></i>
                                                <p className="text-gray-500 font-bold">No consultations booked yet.</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'profile' && mentorProfile && (
                            <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm animate-fadeIn">
                                <h2 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
                                    <i className="fas fa-user-circle text-orange-600"></i>
                                    Profile Details
                                </h2>

                                <div className="space-y-8">
                                    {/* Profile Pic */}
                                    <div className="flex flex-col md:flex-row items-center gap-8 pb-8 border-b border-gray-100">
                                        <div className="relative group">
                                            <img 
                                                src={profileForm.image || 'https://ui-avatars.com/api/?name=' + user.name} 
                                                alt="Profile" 
                                                className="w-32 h-32 rounded-3xl object-cover border-4 border-white shadow-xl"
                                            />
                                            <label className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                                <i className="fas fa-camera text-white text-2xl"></i>
                                                <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                                            </label>
                                        </div>
                                        <div className="flex-1 text-center md:text-left">
                                            <h3 className="text-lg font-bold text-slate-900">Profile Picture</h3>
                                            <p className="text-sm text-gray-500 mb-4">Update your professional photo for students to see.</p>
                                            <button className="text-orange-600 text-xs font-black uppercase tracking-widest hover:text-orange-700">Change Photo</button>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Full Name</label>
                                            <input 
                                                type="text" 
                                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                                                value={profileForm.name || ''}
                                                onChange={e => setProfileForm({...profileForm, name: e.target.value})}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Professional Role</label>
                                            <input 
                                                type="text" 
                                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                                                value={profileForm.role || ''}
                                                onChange={e => setProfileForm({...profileForm, role: e.target.value})}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Education</label>
                                            <input 
                                                type="text" 
                                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                                                value={profileForm.education || ''}
                                                onChange={e => setProfileForm({...profileForm, education: e.target.value})}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Experience</label>
                                            <input 
                                                type="text" 
                                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                                                value={profileForm.experience || ''}
                                                onChange={e => setProfileForm({...profileForm, experience: e.target.value})}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Expertise</label>
                                            <input 
                                                type="text" 
                                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                                                value={profileForm.expertise || ''}
                                                onChange={e => setProfileForm({...profileForm, expertise: e.target.value})}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Languages</label>
                                            <input 
                                                type="text" 
                                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                                                value={profileForm.language || ''}
                                                onChange={e => setProfileForm({...profileForm, language: e.target.value})}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-slate-500 uppercase tracking-widest">About Me</label>
                                        <RichTextEditor 
                                            label="About Me"
                                            value={profileForm.about || ''} 
                                            onChange={val => setProfileForm({...profileForm, about: val})} 
                                        />
                                    </div>

                                    <div className="pt-6 border-t border-gray-100 flex justify-end">
                                        <button 
                                            onClick={handleProfileSave}
                                            className="bg-orange-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-700 shadow-lg shadow-orange-200 transition-all"
                                        >
                                            Save Changes
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'security' && (
                            <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm animate-fadeIn">
                                <h2 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
                                    <i className="fas fa-lock text-orange-600"></i>
                                    Security Settings
                                </h2>

                                <form onSubmit={handlePasswordReset} className="max-w-md space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Current Password</label>
                                        <input 
                                            type="password" 
                                            required
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                                            value={passwordForm.current}
                                            onChange={e => setPasswordForm({...passwordForm, current: e.target.value})}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-slate-500 uppercase tracking-widest">New Password</label>
                                        <input 
                                            type="password" 
                                            required
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                                            value={passwordForm.new}
                                            onChange={e => setPasswordForm({...passwordForm, new: e.target.value})}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Confirm New Password</label>
                                        <input 
                                            type="password" 
                                            required
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                                            value={passwordForm.confirm}
                                            onChange={e => setPasswordForm({...passwordForm, confirm: e.target.value})}
                                        />
                                    </div>
                                    <button 
                                        type="submit"
                                        className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-slate-800 transition-all"
                                    >
                                        Update Password
                                    </button>
                                </form>
                            </div>
                        )}
                    </main>
                </div>
            </div>

            {/* Edit Consultation Modal */}
            {editingConsultation && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-scaleIn">
                        <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="font-bold text-gray-800">Manage Consultation</h3>
                            <button onClick={() => setEditingConsultation(null)} className="text-gray-400 hover:text-gray-600">
                                <i className="fas fa-times"></i>
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Date</label>
                                    <input 
                                        type="date" 
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                        value={editForm.date}
                                        onChange={e => setEditForm({...editForm, date: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Time</label>
                                    <input 
                                        type="text" 
                                        placeholder="e.g. 10:00 AM"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                        value={editForm.time}
                                        onChange={e => setEditForm({...editForm, time: e.target.value})}
                                    />
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</label>
                                <div className="grid grid-cols-2 gap-2">
                                    {(['Pending', 'Approved', 'Rejected', 'Completed'] as UserActivity['status'][]).map(s => (
                                        <button
                                            key={s}
                                            onClick={() => setEditForm({...editForm, status: s})}
                                            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all border ${
                                                editForm.status === s 
                                                ? 'bg-orange-600 text-white border-orange-600 shadow-md shadow-orange-200' 
                                                : 'bg-white text-gray-600 border-gray-200 hover:border-orange-300'
                                            }`}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="pt-4 flex gap-3">
                                <button 
                                    onClick={() => setEditingConsultation(null)}
                                    className="flex-1 px-4 py-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button 
                                    onClick={() => {
                                        if (editingConsultation) {
                                            let details: any = {};
                                            try {
                                                details = JSON.parse(editingConsultation.details || '{}');
                                            } catch (e) {}
                                            
                                            const updatedDetails = JSON.stringify({
                                                ...details,
                                                date: editForm.date,
                                                time: editForm.time
                                            });

                                            onUpdateActivity({
                                                ...editingConsultation,
                                                status: editForm.status,
                                                details: updatedDetails
                                            });
                                            
                                            setEditingConsultation(null);
                                            setMessage({ text: 'Consultation updated successfully!', type: 'success' });
                                            setTimeout(() => setMessage(null), 3000);
                                        }
                                    }}
                                    className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-xl text-sm font-bold hover:bg-orange-700 shadow-lg shadow-orange-200"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MentorDashboard;
