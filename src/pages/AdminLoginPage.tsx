import React, { useState } from 'react';
import { User } from '../types';
import { auth, db } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

interface AdminLoginPageProps {
    onBack: () => void;
    onLoginSuccess: (user: User) => void;
    users: User[];
    mode?: 'admin' | 'team';
}

const AdminLoginPage: React.FC<AdminLoginPageProps> = ({ onBack, onLoginSuccess, users, mode = 'admin' }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const firebaseUser = userCredential.user;
            
            const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
            if (userDoc.exists()) {
                const userData = userDoc.data() as User;
                
                if (userData.role === 'student') {
                    await auth.signOut();
                    setError('Access Denied. Students must use the Student Portal.');
                    setIsLoading(false);
                    return;
                }

                if (mode === 'admin' && userData.role !== 'admin') {
                    await auth.signOut();
                    setError('Access Denied. This portal is for Administrators only.');
                    setIsLoading(false);
                    return;
                }
                
                if (mode === 'team' && userData.role === 'admin') {
                    await auth.signOut();
                    setError('Access Denied. Administrators should use the Admin Portal.');
                    setIsLoading(false);
                    return;
                }

                onLoginSuccess({ ...userData, id: firebaseUser.uid });
            } else {
                await auth.signOut();
                setError('Access Denied. Account profile not found.');
            }
        } catch (err: any) {
            console.error(err);
            if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
                setError('Invalid credentials. Please check your email and password.');
            } else {
                setError('An error occurred. Please try again later.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className={`min-h-screen ${mode === 'admin' ? 'bg-slate-900' : 'bg-orange-950'} flex flex-col justify-center items-center font-inter relative overflow-hidden`}>
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className={`absolute -top-40 -right-40 w-96 h-96 ${mode === 'admin' ? 'bg-orange-600' : 'bg-orange-500'} rounded-full blur-[100px] opacity-20`}></div>
                <div className={`absolute bottom-0 left-0 w-96 h-96 ${mode === 'admin' ? 'bg-purple-600' : 'bg-indigo-600'} rounded-full blur-[100px] opacity-20`}></div>
            </div>

            <div className="relative z-10 w-full max-w-md px-4">
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl">
                    <div className="flex justify-center mb-8">
                        <div className={`w-16 h-16 ${mode === 'admin' ? 'bg-orange-600' : 'bg-indigo-600'} rounded-xl flex items-center justify-center text-white text-3xl font-bold shadow-lg ${mode === 'admin' ? 'shadow-orange-500/30' : 'shadow-indigo-500/30'}`}>
                            {mode === 'admin' ? 'A' : 'T'}
                        </div>
                    </div>
                    
                    <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold text-white mb-2">{mode === 'admin' ? 'Admin Portal' : 'Team Portal'}</h2>
                        <p className="text-slate-400 text-sm">{mode === 'admin' ? 'Authorized Administrators only.' : 'Staff & Team members only.'}</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-5">
                        <div>
                            <label className="block text-xs font-bold text-slate-400 uppercase mb-1 ml-1">Email Address</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <i className="fas fa-envelope text-slate-500 text-sm"></i>
                                </div>
                                <input 
                                    type="email" 
                                    className="w-full bg-slate-800/50 border border-slate-700 text-white rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition placeholder-slate-600 text-sm font-medium"
                                    placeholder="name@admissiondunia.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-400 uppercase mb-1 ml-1">Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <i className="fas fa-lock text-slate-500 text-sm"></i>
                                </div>
                                <input 
                                    type="password" 
                                    className="w-full bg-slate-800/50 border border-slate-700 text-white rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition placeholder-slate-600 text-sm font-medium"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="flex justify-end mt-1">
                                <button 
                                    type="button"
                                    onClick={() => alert('Please contact the Super Admin to reset your staff password.')}
                                    className="text-[10px] text-slate-500 hover:text-orange-500 transition"
                                >
                                    Forgot Password?
                                </button>
                            </div>
                        </div>

                        {error && (
                            <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-2 rounded-lg text-xs font-medium flex items-center gap-2">
                                <i className="fas fa-exclamation-circle"></i> {error}
                            </div>
                        )}

                        <button 
                            type="submit" 
                            disabled={isLoading}
                            className={`w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-orange-900/50 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {isLoading ? (
                                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Authenticating...</>
                            ) : (
                                <>Access Dashboard <i className="fas fa-arrow-right"></i></>
                            )}
                        </button>
                    </form>
                </div>

                <button 
                    onClick={onBack} 
                    className="w-full mt-6 text-slate-500 hover:text-white text-sm font-medium transition flex items-center justify-center gap-2"
                >
                    <i className="fas fa-long-arrow-alt-left"></i> Return to Main Website
                </button>
            </div>
        </div>
    );
};

export default AdminLoginPage;