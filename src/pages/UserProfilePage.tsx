import React, { useEffect, useMemo, useState } from 'react';
import { User, UserActivity, AdminActivity } from '../types';

interface UserProfilePageProps {
    user: User;
    history: UserActivity[];
    onBack: () => void;
    onLogout: () => void;
    onUpdateUser: (user: User) => void;
    onDeleteUser: (userId: string | number) => void;
    onDashboardClick?: () => void;
}

const UserProfilePage: React.FC<UserProfilePageProps> = ({ 
    user, 
    history, 
    onBack, 
    onLogout, 
    onUpdateUser,
    onDeleteUser,
    onDashboardClick 
}) => {
    const [activeTab, setActiveTab] = useState<'activity' | 'profile' | 'security'>('activity');
    const [profileForm, setProfileForm] = useState<Partial<User>>({ ...user });
    const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });
    const [message, setMessage] = useState<{ text: string, type: 'success' | 'error' } | null>(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const isStaff = user.role && user.role !== 'student';

    const handleProfileSave = (e: React.FormEvent) => {
        e.preventDefault();
        onUpdateUser({ ...user, ...profileForm } as User);
        setMessage({ text: 'Profile updated successfully!', type: 'success' });
        setTimeout(() => setMessage(null), 3000);
    };

    const handlePasswordReset = (e: React.FormEvent) => {
        e.preventDefault();
        if (passwordForm.new !== passwordForm.confirm) {
            setMessage({ text: 'Passwords do not match!', type: 'error' });
            return;
        }
        
        // In a real app, we'd verify current password and call API
        // Here we update the user object and call onUpdateUser
        const updatedUser = { ...user, password: passwordForm.new };
        onUpdateUser(updatedUser);
        
        setMessage({ text: 'Password reset successfully!', type: 'success' });
        setPasswordForm({ current: '', new: '', confirm: '' });
        setTimeout(() => setMessage(null), 3000);
    };

    const handleDeleteAccount = () => {
        if (user.id) {
            onDeleteUser(user.id);
            onLogout();
        }
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfileForm(prev => ({ ...prev, avatar: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    // Mock generator for staff activities since we don't have a real backend for this
    const staffActivities = useMemo(() => {
        if (!isStaff) return [];
        const actions: AdminActivity[] = [];
        
        for (let i = 0; i < 8; i++) {
            const isNews = user.role === 'news_author';
            const isUni = user.role === 'university_manager';
            
            let action: AdminActivity['action'] = 'update';
            let desc = '';
            
            if (isNews) {
                desc = i % 2 === 0 ? 'Published article "Future of AI"' : 'Edited source for "Top Colleges"';
                action = i % 2 === 0 ? 'create' : 'update';
            } else if (isUni) {
                desc = i % 2 === 0 ? 'Updated Fees for Amity Online' : 'Added new course to Jain University';
                action = i % 2 === 0 ? 'update' : 'create';
            } else {
                desc = 'Generated monthly performance report';
                action = 'export';
            }

            actions.push({
                id: i,
                userId: user.id || 0,
                action,
                target: isNews ? 'news' : isUni ? 'university' : 'report',
                description: desc,
                date: new Date(Date.now() - i * 86400000).toLocaleDateString(),
                timestamp: '10:30 AM'
            });
        }
        return actions;
    }, [user.role, isStaff, user.id]);

    const getIcon = (type: UserActivity['type']) => {
        switch (type) {
            case 'application': return 'fa-university';
            case 'brochure': return 'fa-file-pdf';
            case 'consultation': return 'fa-user-tie';
            case 'contact': return 'fa-address-book';
            case 'job_application': return 'fa-briefcase';
            default: return 'fa-history';
        }
    };

    const getColor = (type: UserActivity['type']) => {
        switch (type) {
            case 'application': return 'bg-blue-100 text-blue-600';
            case 'brochure': return 'bg-red-100 text-red-600';
            case 'consultation': return 'bg-purple-100 text-purple-600';
            case 'contact': return 'bg-green-100 text-green-600';
            case 'job_application': return 'bg-orange-100 text-orange-600';
            default: return 'bg-gray-100 text-gray-600';
        }
    };

    const getRoleBadge = () => {
        const role = user.role || 'student';
        const labels: Record<string, string> = {
            student: 'Student Account',
            admin: 'Super Admin',
            university_manager: 'University Manager',
            news_author: 'News Author',
            data_analyst: 'Data Analyst'
        };
        const colors: Record<string, string> = {
            student: 'bg-blue-50 text-blue-700',
            admin: 'bg-purple-100 text-purple-700 border border-purple-200',
            university_manager: 'bg-indigo-100 text-indigo-700 border border-indigo-200',
            news_author: 'bg-green-100 text-green-700 border border-green-200',
            data_analyst: 'bg-orange-100 text-orange-700 border border-orange-200'
        };

        return (
            <div className={`${colors[role] || colors.student} text-[10px] font-black px-3 py-1 rounded-full inline-block uppercase tracking-widest`}>
                {labels[role] || role.replace('_', ' ')}
            </div>
        );
    };

    return (
        <div className="bg-gray-50 min-h-screen pb-12 font-inter">
            {/* Header */}
            <div className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-[1000px] mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button onClick={onBack} className="text-gray-600 hover:text-blue-600 transition p-2 rounded-full hover:bg-gray-100">
                            <i className="fas fa-arrow-left text-xl"></i>
                        </button>
                        <h1 className="text-xl font-black text-gray-900 tracking-tight">My Profile</h1>
                    </div>
                    <button onClick={onLogout} className="text-red-500 font-bold text-sm hover:bg-red-50 px-3 py-1.5 rounded-lg transition flex items-center gap-2">
                        <i className="fas fa-sign-out-alt"></i> Logout
                    </button>
                </div>
            </div>

            <div className="max-w-[1000px] mx-auto px-4 py-8">
                {message && (
                    <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 animate-slideDown ${
                        message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'
                    }`}>
                        <i className={`fas ${message.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
                        <span className="text-sm font-bold">{message.text}</span>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Left Column: User Info */}
                    <div className="md:col-span-1 space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 text-center relative overflow-hidden">
                            <div className={`absolute top-0 left-0 w-full h-24 ${isStaff ? 'bg-gradient-to-r from-slate-800 to-slate-900' : 'bg-gradient-to-r from-blue-600 to-blue-400'}`}></div>
                            <div className="relative z-10">
                                <div className="w-24 h-24 bg-white rounded-full p-1 mx-auto mb-4 shadow-md group relative">
                                    <img src={user.avatar || null} alt={user.name} className="w-full h-full rounded-full object-cover" />
                                    <label className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                        <i className="fas fa-camera text-white"></i>
                                        <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                                    </label>
                                </div>
                                <h2 className="text-xl font-black text-gray-900 tracking-tight">{user.name}</h2>
                                <p className="text-sm text-gray-500 mb-4">{user.email}</p>
                                {getRoleBadge()}
                                
                                <div className="mt-6 pt-6 border-t border-gray-100 text-left space-y-3">
                                    <div className="flex items-center gap-3 text-sm text-gray-600">
                                        <i className="fas fa-phone-alt text-gray-400 w-5"></i> {user.phone}
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-gray-600">
                                        <i className="fas fa-map-marker-alt text-gray-400 w-5"></i> {user.city || 'India'}
                                    </div>
                                    {isStaff && (
                                        <div className="flex items-center gap-3 text-sm text-gray-600">
                                            <i className="fas fa-id-badge text-gray-400 w-5"></i> Staff ID: #{user.id || 'N/A'}
                                        </div>
                                    )}
                                </div>
                                
                                <div className="mt-6 pt-6 border-t border-gray-100 space-y-2">
                                    <button 
                                        onClick={() => setActiveTab('profile')}
                                        className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'profile' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
                                    >
                                        <i className="fas fa-user-edit"></i> Edit Profile
                                    </button>
                                    <button 
                                        onClick={() => setActiveTab('security')}
                                        className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'security' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
                                    >
                                        <i className="fas fa-shield-alt"></i> Security
                                    </button>
                                    <button 
                                        onClick={() => setActiveTab('activity')}
                                        className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'activity' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
                                    >
                                        <i className="fas fa-history"></i> Activity Log
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Quick Stats / Actions */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            {isStaff ? (
                                <div>
                                    <h3 className="font-black text-gray-900 mb-4 uppercase text-xs tracking-widest">Staff Actions</h3>
                                    <p className="text-xs text-gray-500 mb-4">Access the admin dashboard to manage content and view reports.</p>
                                    <button 
                                        onClick={onDashboardClick}
                                        className="w-full bg-slate-900 text-white font-bold py-3 rounded-lg hover:bg-slate-800 transition shadow-md flex items-center justify-center gap-2"
                                    >
                                        <i className="fas fa-tachometer-alt"></i> Open Dashboard
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <h3 className="font-black text-gray-900 mb-4 uppercase text-xs tracking-widest">Your Journey</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-gray-50 p-3 rounded-xl text-center">
                                            <div className="text-2xl font-black text-blue-600">{history.filter(h => h.type === 'application').length}</div>
                                            <div className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Apps</div>
                                        </div>
                                        <div className="bg-gray-50 p-3 rounded-xl text-center">
                                            <div className="text-2xl font-black text-green-600">{history.filter(h => h.type === 'brochure').length}</div>
                                            <div className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Docs</div>
                                        </div>
                                        <div className="bg-gray-50 p-3 rounded-xl text-center">
                                            <div className="text-2xl font-black text-purple-600">{history.filter(h => h.type === 'consultation').length}</div>
                                            <div className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Mentors</div>
                                        </div>
                                        <div className="bg-gray-50 p-3 rounded-xl text-center">
                                            <div className="text-2xl font-black text-orange-600">{history.filter(h => h.type === 'job_application').length}</div>
                                            <div className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Jobs</div>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Activity History or Work Status */}
                    <div className="md:col-span-2">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 min-h-[500px]">
                            {activeTab === 'activity' && (
                                <div className="animate-fadeIn">
                                    <h3 className="text-lg font-black text-gray-900 mb-6 flex items-center gap-2 tracking-tight">
                                        <i className={`fas ${isStaff ? 'fa-briefcase text-slate-700' : 'fa-history text-blue-500'}`}></i> 
                                        {isStaff ? 'Work Activity Overview' : 'Recent Activity'}
                                    </h3>

                                    {isStaff ? (
                                        <div className="space-y-6">
                                            {staffActivities.map((item) => (
                                                <div key={item.id} className="flex gap-4 group">
                                                    <div className="flex flex-col items-center">
                                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-sm z-10 ${
                                                            item.action === 'create' ? 'bg-green-100 text-green-600' :
                                                            item.action === 'update' ? 'bg-blue-100 text-blue-600' :
                                                            'bg-slate-100 text-slate-600'
                                                        }`}>
                                                            <i className={`fas ${
                                                                item.action === 'create' ? 'fa-plus' :
                                                                item.action === 'update' ? 'fa-pen' :
                                                                'fa-cog'
                                                            }`}></i>
                                                        </div>
                                                        <div className="w-0.5 flex-1 bg-gray-100 group-last:hidden mt-2"></div>
                                                    </div>
                                                    <div className="flex-1 bg-slate-50 rounded-xl p-4 border border-slate-200 hover:border-blue-300 transition mb-2">
                                                        <div className="flex justify-between items-start mb-1">
                                                            <div className="flex items-center gap-2">
                                                                <h4 className="font-bold text-slate-900 text-sm">{item.description}</h4>
                                                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                                                                    item.action === 'create' ? 'bg-green-100 text-green-700' : 
                                                                    item.action === 'update' ? 'bg-blue-100 text-blue-700' : 'bg-slate-200 text-slate-600'
                                                                }`}>
                                                                    {item.action}
                                                                </span>
                                                            </div>
                                                            <span className="text-[10px] font-mono text-slate-400">{item.timestamp}</span>
                                                        </div>
                                                        <div className="flex items-center gap-3 text-xs text-slate-500 mt-2">
                                                            <span className="flex items-center gap-1"><i className="far fa-calendar"></i> {item.date}</span>
                                                            <span className="flex items-center gap-1"><i className="fas fa-tag"></i> {item.target}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <>
                                            {history.length === 0 ? (
                                                <div className="text-center py-20">
                                                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                                        <i className="fas fa-clipboard-list text-3xl text-gray-300"></i>
                                                    </div>
                                                    <h4 className="font-bold text-gray-700">No recent activity</h4>
                                                    <p className="text-sm text-gray-500 mt-1">
                                                        Start exploring universities and mentors to build your history.
                                                    </p>
                                                    <button onClick={onBack} className="mt-6 bg-blue-600 text-white font-bold py-2 px-6 rounded-full hover:bg-blue-700 transition shadow-lg">
                                                        Explore Now
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="space-y-6">
                                                    {history.map((item) => {
                                                        let detailsObj: any = null;
                                                        if (item.details && item.details.startsWith('{')) {
                                                            try {
                                                                detailsObj = JSON.parse(item.details);
                                                            } catch (e) {}
                                                        }

                                                        return (
                                                            <div key={item.id} className="flex gap-4 group">
                                                                <div className="flex flex-col items-center">
                                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${getColor(item.type)} shadow-sm z-10`}>
                                                                        <i className={`fas ${getIcon(item.type)}`}></i>
                                                                    </div>
                                                                    <div className="w-0.5 flex-1 bg-gray-100 group-last:hidden mt-2"></div>
                                                                </div>
                                                                <div className="flex-1 bg-gray-50 rounded-xl p-4 border border-gray-100 hover:border-blue-200 transition mb-2">
                                                                    <div className="flex justify-between items-start mb-1">
                                                                        <h4 className="font-bold text-gray-900 text-sm">{item.title}</h4>
                                                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                                                            item.status === 'Completed' || item.status === 'Downloaded' || item.status === 'Approved' ? 'bg-green-100 text-green-700' : 
                                                                            item.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                                                                        }`}>
                                                                            {item.status}
                                                                        </span>
                                                                    </div>
                                                                    {detailsObj ? (
                                                                        <div className="text-xs text-gray-500 mb-2 flex flex-wrap gap-x-4 gap-y-1">
                                                                            {detailsObj.mode && <span><i className="fas fa-video mr-1 opacity-50"></i> {detailsObj.mode}</span>}
                                                                            {detailsObj.date && <span><i className="far fa-calendar mr-1 opacity-50"></i> {detailsObj.date}</span>}
                                                                            {detailsObj.time && <span><i className="far fa-clock mr-1 opacity-50"></i> {detailsObj.time}</span>}
                                                                            {detailsObj.mentorName && <span><i className="fas fa-user-tie mr-1 opacity-50"></i> {detailsObj.mentorName}</span>}
                                                                        </div>
                                                                    ) : (
                                                                        <p className="text-xs text-gray-500 mb-2">{item.details}</p>
                                                                    )}
                                                                    <div className="text-[10px] text-gray-400 flex items-center gap-1">
                                                                        <i className="far fa-clock"></i> {item.date}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            )}
                                        </>
                                    )}
                                </div>
                            )}

                            {activeTab === 'profile' && (
                                <div className="animate-fadeIn">
                                    <h3 className="text-lg font-black text-gray-900 mb-6 flex items-center gap-2 tracking-tight">
                                        <i className="fas fa-user-edit text-blue-500"></i> Edit Profile
                                    </h3>
                                    <form onSubmit={handleProfileSave} className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Full Name</label>
                                                <input 
                                                    type="text" 
                                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                                    value={profileForm.name || ''}
                                                    onChange={e => setProfileForm({...profileForm, name: e.target.value})}
                                                    required
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Phone Number</label>
                                                <input 
                                                    type="tel" 
                                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                                    value={profileForm.phone || ''}
                                                    onChange={e => setProfileForm({...profileForm, phone: e.target.value})}
                                                    required
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-black text-gray-500 uppercase tracking-widest">City</label>
                                                <input 
                                                    type="text" 
                                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                                    value={profileForm.city || ''}
                                                    onChange={e => setProfileForm({...profileForm, city: e.target.value})}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Email Address</label>
                                                <input 
                                                    type="email" 
                                                    className="w-full bg-gray-100 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-500 cursor-not-allowed outline-none"
                                                    value={user.email}
                                                    disabled
                                                />
                                                <p className="text-[10px] text-gray-400">Email cannot be changed for security reasons.</p>
                                            </div>
                                        </div>
                                        <div className="pt-6 border-t border-gray-100 flex justify-end">
                                            <button type="submit" className="bg-blue-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-200">
                                                Save Changes
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            )}

                            {activeTab === 'security' && (
                                <div className="animate-fadeIn">
                                    <h3 className="text-lg font-black text-gray-900 mb-6 flex items-center gap-2 tracking-tight">
                                        <i className="fas fa-shield-alt text-blue-500"></i> Security Settings
                                    </h3>
                                    
                                    <div className="space-y-8">
                                        <form onSubmit={handlePasswordReset} className="space-y-6 max-w-md">
                                            <h4 className="font-bold text-gray-800 text-sm">Change Password</h4>
                                            <div className="space-y-4">
                                                <div className="space-y-2">
                                                    <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Current Password</label>
                                                    <input 
                                                        type="password" 
                                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                                        value={passwordForm.current}
                                                        onChange={e => setPasswordForm({...passwordForm, current: e.target.value})}
                                                        required
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-xs font-black text-gray-500 uppercase tracking-widest">New Password</label>
                                                    <input 
                                                        type="password" 
                                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                                        value={passwordForm.new}
                                                        onChange={e => setPasswordForm({...passwordForm, new: e.target.value})}
                                                        required
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Confirm New Password</label>
                                                    <input 
                                                        type="password" 
                                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                                        value={passwordForm.confirm}
                                                        onChange={e => setPasswordForm({...passwordForm, confirm: e.target.value})}
                                                        required
                                                    />
                                                </div>
                                            </div>
                                            <button type="submit" className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-slate-800 transition shadow-lg">
                                                Update Password
                                            </button>
                                        </form>

                                        <div className="pt-8 border-t border-gray-100">
                                            <h4 className="font-bold text-red-600 text-sm mb-2">Danger Zone</h4>
                                            <p className="text-xs text-gray-500 mb-4">Once you delete your account, there is no going back. Please be certain.</p>
                                            <button 
                                                onClick={() => setShowDeleteConfirm(true)}
                                                className="bg-red-50 text-red-600 border border-red-100 font-bold py-2 px-6 rounded-lg hover:bg-red-100 transition text-sm"
                                            >
                                                Delete My Account
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-scaleIn">
                        <div className="p-6 text-center">
                            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <i className="fas fa-exclamation-triangle text-2xl text-red-500"></i>
                            </div>
                            <h3 className="text-lg font-black text-gray-900 mb-2">Delete Account?</h3>
                            <p className="text-sm text-gray-500 mb-6">
                                Are you sure you want to delete your account? This action cannot be undone and you will lose all your data.
                            </p>
                            <div className="flex gap-3">
                                <button 
                                    onClick={() => setShowDeleteConfirm(false)}
                                    className="flex-1 px-4 py-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button 
                                    onClick={handleDeleteAccount}
                                    className="flex-1 px-4 py-2 bg-red-600 text-white rounded-xl text-sm font-bold hover:bg-red-700 shadow-lg shadow-red-200"
                                >
                                    Yes, Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserProfilePage;
