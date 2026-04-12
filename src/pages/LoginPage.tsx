import React, { useState } from 'react';
import { User } from '../types';
import { auth, db } from '../firebase';
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, sendPasswordResetEmail } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

interface LoginPageProps {
    onBack: () => void;
    onSignUpClick: () => void;
    onLoginSuccess: (user: User) => void;
    onResetPassword?: (email: string, newPassword: string) => void;
    users?: User[];
}

const LoginPage: React.FC<LoginPageProps> = ({ onBack, onSignUpClick, onLoginSuccess, onResetPassword, users = [] }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showForgot, setShowForgot] = useState(false);
    const [resetStep, setResetStep] = useState<'email' | 'success'>('email');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const firebaseUser = userCredential.user;
            
            const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
            if (userDoc.exists()) {
                const userData = userDoc.data() as User;
                if (userData.role && userData.role !== 'student') {
                    await auth.signOut();
                    setError('Access Denied: Staff members must use the Admin/Staff Portal.');
                } else {
                    onLoginSuccess({ ...userData, id: firebaseUser.uid });
                }
            } else {
                setError('User profile not found.');
            }
        } catch (err: any) {
            console.error(err);
            if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
                setError('Invalid email or password.');
            } else if (err.code === 'auth/operation-not-allowed') {
                setError('Email/Password login is not enabled in Firebase. Please enable it in the Firebase Console under Authentication > Sign-in method.');
            } else {
                setError('An error occurred during login. Please try again.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setError('');
        setIsLoading(true);
        const provider = new GoogleAuthProvider();
        try {
            const result = await signInWithPopup(auth, provider);
            const firebaseUser = result.user;
            
            const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
            if (userDoc.exists()) {
                const userData = userDoc.data() as User;
                onLoginSuccess({ ...userData, id: firebaseUser.uid });
            } else {
                // Profile will be created by App.tsx onAuthStateChanged
                // But we can also do it here if we want immediate data
                onLoginSuccess({
                    name: firebaseUser.displayName || 'User',
                    email: firebaseUser.email || '',
                    avatar: firebaseUser.photoURL || '',
                    phone: '',
                    role: 'student',
                    id: firebaseUser.uid
                });
            }
        } catch (err: any) {
            console.error(err);
            if (err.code === 'auth/operation-not-allowed') {
                setError('Google login is not enabled in Firebase. Please enable it in the Firebase Console under Authentication > Sign-in method.');
            } else {
                setError('Google login failed. Please try again.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleForgotSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            await sendPasswordResetEmail(auth, email);
            setResetStep('success');
        } catch (err: any) {
            console.error(err);
            setError('Failed to send reset email. Please check the email address.');
        } finally {
            setIsLoading(false);
        }
    };

    if (showForgot) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-inter relative">
                <button 
                    onClick={() => setShowForgot(false)} 
                    className="absolute top-6 left-6 text-gray-500 hover:text-blue-600 flex items-center gap-2 transition"
                >
                    <i className="fas fa-arrow-left"></i> Back to Login
                </button>

                <div className="sm:mx-auto sm:w-full sm:max-w-md">
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        {resetStep === 'email' ? 'Reset Password' : 'Password Reset Sent'}
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        {resetStep === 'email' ? 'Enter your email to receive a reset link.' : 'Check your inbox for instructions.'}
                    </p>
                </div>

                <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                    <div className="bg-white py-8 px-4 shadow-xl sm:rounded-xl sm:px-10 border border-gray-100">
                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-xs font-bold flex items-center gap-2 mb-6">
                                <i className="fas fa-exclamation-circle text-sm"></i> {error}
                            </div>
                        )}

                        {resetStep === 'email' && (
                            <form className="space-y-6" onSubmit={handleForgotSubmit}>
                                <div>
                                    <label htmlFor="reset-email" className="block text-sm font-medium text-gray-700">
                                        Email address
                                    </label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <i className="fas fa-envelope text-gray-400 text-sm"></i>
                                        </div>
                                        <input
                                            id="reset-email"
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="bg-white focus:ring-orange-500 focus:border-orange-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-lg p-2.5 border outline-none transition"
                                            placeholder="student@example.com"
                                        />
                                    </div>
                                </div>
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-orange-600 hover:bg-orange-700 transition-all disabled:opacity-50"
                                >
                                    {isLoading ? 'Sending...' : 'Send Reset Link'}
                                </button>
                            </form>
                        )}

                        {resetStep === 'success' && (
                            <div className="text-center">
                                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                                    <i className="fas fa-check"></i>
                                </div>
                                <p className="text-gray-600 mb-6">If an account exists for {email}, you will receive a password reset link shortly.</p>
                                <button
                                    onClick={() => {
                                        setShowForgot(false);
                                        setResetStep('email');
                                        setEmail('');
                                        setPassword('');
                                    }}
                                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-orange-600 hover:bg-orange-700 transition-all"
                                >
                                    Go to Login
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-inter relative">
            <button 
                onClick={onBack} 
                className="absolute top-6 left-6 text-gray-500 hover:text-blue-600 flex items-center gap-2 transition"
            >
                <i className="fas fa-arrow-left"></i> Back to Home
            </button>

            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center mb-6">
                    <div className="text-3xl font-bold text-orange-900 leading-none">
                        Admission <span className="text-orange-500">Dunia</span>
                    </div>
                </div>
                <div className="text-center">
                    <span className="bg-orange-100 text-orange-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Student Portal</span>
                </div>
                <h2 className="mt-4 text-center text-3xl font-extrabold text-gray-900">
                    Student Login
                </h2>
                <p className="mt-2 text-center text-sm text-gray-600">
                    Or{' '}
                    <button onClick={onSignUpClick} className="font-medium text-blue-600 hover:text-blue-500">
                        create a new account
                    </button>
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow-xl sm:rounded-xl sm:px-10 border border-gray-100">
                    
                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-xs font-bold flex items-center gap-2 mb-6">
                            <i className="fas fa-exclamation-circle text-sm"></i> {error}
                        </div>
                    )}

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                Email address
                            </label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <i className="fas fa-envelope text-gray-400 text-sm"></i>
                                </div>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="bg-white focus:ring-orange-500 focus:border-orange-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-lg p-2.5 border outline-none transition"
                                    placeholder="student@example.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                                Password
                            </label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <i className="fas fa-lock text-gray-400 text-sm"></i>
                                </div>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="bg-white focus:ring-orange-500 focus:border-orange-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-lg p-2.5 border outline-none transition"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input
                                    id="remember-me"
                                    name="remember-me"
                                    type="checkbox"
                                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded bg-white"
                                />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                                    Remember me
                                </label>
                            </div>

                            <div className="text-sm">
                                <button 
                                    type="button"
                                    onClick={() => setShowForgot(true)}
                                    className="font-medium text-orange-600 hover:text-orange-500"
                                >
                                    Forgot your password?
                                </button>
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-all transform active:scale-95 disabled:opacity-50"
                            >
                                {isLoading ? 'Signing in...' : 'Sign in'}
                            </button>
                        </div>
                    </form>

                    <div className="mt-6">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-300" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-white text-gray-500">Or continue with</span>
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-3">
                            <div>
                                <button
                                    onClick={handleGoogleLogin}
                                    disabled={isLoading}
                                    className="w-full inline-flex justify-center py-2.5 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 transition disabled:opacity-50"
                                >
                                    <i className="fab fa-google text-red-500 text-lg"></i>
                                    <span className="sr-only">Sign in with Google</span>
                                </button>
                            </div>

                            <div>
                                <a
                                    href="#"
                                    className="w-full inline-flex justify-center py-2.5 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 transition"
                                >
                                    <i className="fab fa-linkedin text-blue-700 text-lg"></i>
                                    <span className="sr-only">Sign in with LinkedIn</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;