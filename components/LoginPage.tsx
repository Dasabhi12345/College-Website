import React, { useState } from 'react';
import { User } from '../types';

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
    const [resetStep, setResetStep] = useState<'email' | 'newPassword' | 'success'>('email');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [resetUser, setResetUser] = useState<User | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const foundUser = users.find(u => u.email && email && u.email.toLowerCase() === email.toLowerCase());
        
        if (foundUser) {
            if (foundUser.role && foundUser.role !== 'student') {
                setError('Access Denied: Staff members must use the Admin/Staff Portal.');
                return;
            }
            if (foundUser.password === password) {
                onLoginSuccess(foundUser);
            } else {
                setError('Invalid password. Please try again.');
            }
        } else {
            setError('Account not found. Please sign up first.');
        }
    };

    const handleForgotSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const foundUser = users.find(u => u.email && email && u.email.toLowerCase() === email.toLowerCase());
        if (foundUser) {
            setResetUser(foundUser);
            setResetStep('newPassword');
        } else {
            setError('No account found with this email address.');
        }
    };

    const handleResetPassword = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (newPassword !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        if (newPassword.length < 6) {
            setError('Password must be at least 6 characters long.');
            return;
        }

        if (resetUser && resetUser.email) {
            if (onResetPassword) {
                onResetPassword(resetUser.email, newPassword);
            }
            setResetStep('success');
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
                        {resetStep === 'email' ? 'Reset Password' : resetStep === 'newPassword' ? 'Set New Password' : 'Password Reset Successful'}
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        {resetStep === 'email' ? 'Enter your email to find your account.' : resetStep === 'newPassword' ? 'Create a strong password for your account.' : 'You can now sign in with your new password.'}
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
                                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-orange-600 hover:bg-orange-700 transition-all"
                                >
                                    Find Account
                                </button>
                            </form>
                        )}

                        {resetStep === 'newPassword' && (
                            <form className="space-y-6" onSubmit={handleResetPassword}>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">New Password</label>
                                    <input
                                        type="password"
                                        required
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        className="mt-1 bg-white focus:ring-orange-500 focus:border-orange-500 block w-full sm:text-sm border-gray-300 rounded-lg p-2.5 border outline-none transition"
                                        placeholder="••••••••"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Confirm New Password</label>
                                    <input
                                        type="password"
                                        required
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="mt-1 bg-white focus:ring-orange-500 focus:border-orange-500 block w-full sm:text-sm border-gray-300 rounded-lg p-2.5 border outline-none transition"
                                        placeholder="••••••••"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-orange-600 hover:bg-orange-700 transition-all"
                                >
                                    Reset Password
                                </button>
                            </form>
                        )}

                        {resetStep === 'success' && (
                            <div className="text-center">
                                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                                    <i className="fas fa-check"></i>
                                </div>
                                <p className="text-gray-600 mb-6">Your password has been reset successfully.</p>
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
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-all transform active:scale-95"
                            >
                                Sign in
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
                                <a
                                    href="#"
                                    className="w-full inline-flex justify-center py-2.5 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 transition"
                                >
                                    <i className="fab fa-google text-red-500 text-lg"></i>
                                    <span className="sr-only">Sign in with Google</span>
                                </a>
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