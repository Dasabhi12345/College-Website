import React, { useState, useRef, useEffect } from 'react';
import { UserActivity, University, Review, User, CollegeApplication } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { generateAIResponse } from '../services/geminiService';

interface ComparisonPoint {
    parameter: string;
    val1: string;
    val2: string;
    winner?: 1 | 2 | 0;
}

interface ComparisonData {
    university1: string;
    university2: string;
    comparisonPoints: ComparisonPoint[];
    conclusion: string;
    winner?: string;
}

interface CollegeProfileProps {
    university: University;
    onBack: () => void;
    onAction: (type: UserActivity['type'], title: string, details?: string) => void;
    reviews: Review[];
    onAddReview: (review: Omit<Review, 'id' | 'date' | 'status'>) => void;
    user: User | null;
    onApplyNow: (app: Omit<CollegeApplication, 'id' | 'date' | 'timestamp' | 'status'>) => void;
    onLoginClick: () => void;
    onBrochureDownload: (universityId: string | number) => void;
    universities: University[];
    autoOpenApplyForm?: boolean;
    onApplyFormOpened?: () => void;
}

const CollegeProfile: React.FC<CollegeProfileProps> = ({ 
    university, 
    onBack, 
    onAction,
    reviews = [],
    onAddReview,
    user,
    onApplyNow,
    onLoginClick,
    onBrochureDownload,
    universities = [],
    autoOpenApplyForm,
    onApplyFormOpened
}) => {
    const [activeTab, setActiveTab] = useState('Info');
    const [reviewRating, setReviewRating] = useState(5);
    const [reviewComment, setReviewComment] = useState('');
    const [showReviewForm, setShowReviewForm] = useState(false);
    const [reviewSubmitted, setReviewSubmitted] = useState(false);

    const [showApplyForm, setShowApplyForm] = useState(false);
    const [applicationSubmitted, setApplicationSubmitted] = useState(false);
    
    // Comparison States
    const [compareWithId, setCompareWithId] = useState<string | number | null>(null);
    const [comparisonData, setComparisonData] = useState<ComparisonData | null>(null);
    const [isComparing, setIsComparing] = useState(false);
    const [compareError, setCompareError] = useState('');

    const [touched, setTouched] = useState<Record<string, boolean>>({});
    const [formData, setFormData] = useState({
        fullName: user?.name || '',
        email: user?.email || '',
        fathersName: '',
        city: '',
        address: '',
        pincode: '',
        mobile: user?.phone || '',
        lastPercentage: '',
        course: '',
        lastExamStatus: 'Passed' as 'Passed' | 'Appearing',
        entranceExam: ''
    });

    useEffect(() => {
        if (autoOpenApplyForm && user) {
            setShowApplyForm(true);
            onApplyFormOpened?.();
        }
    }, [autoOpenApplyForm, user, onApplyFormOpened]);

    useEffect(() => {
        if (user) {
            setFormData(prev => ({
                ...prev,
                fullName: user.name,
                email: user.email,
                mobile: user.phone
            }));
        }
    }, [user]);

    const handleApplyClick = () => {
        if (!user) {
            onLoginClick();
        } else {
            setShowApplyForm(true);
        }
    };

    const handleBlur = (field: string) => {
        setTouched(prev => ({ ...prev, [field]: true }));
    };

    const isError = (field: string) => {
        const value = (formData as any)[field];
        return touched[field] && (!value || !value.toString().trim());
    };

    const ErrorMsg = () => (
        <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-red-500 text-[10px] font-bold mt-1 uppercase tracking-tight"
        >
            this field is not filled please filled first
        </motion.p>
    );

    const tabs = [
        "Info", "Courses & Fees", "Admission 2026", "Reviews", "CutOff", 
        "Placement", "Ranking", "Gallery", "Scholarship", "Faculty", 
        "News & Articles", "Hostel", "Q&A", "College Compare"
    ];

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [university]);

    // --- Drag to Scroll Logic for Tabs ---
    const tabsRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);
    const [isMoved, setIsMoved] = useState(false);

    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        setIsMoved(false);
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
        if (Math.abs(walk) > 5) {
            setIsMoved(true);
        }
        if (tabsRef.current) {
            tabsRef.current.scrollLeft = scrollLeft - walk;
        }
    };

    // Scroll active tab into view when it changes
    useEffect(() => {
        if (tabsRef.current) {
            const activeBtn = tabsRef.current.querySelector(`button[data-tab="${activeTab}"]`) as HTMLElement;
            if (activeBtn) {
                activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            }
        }
    }, [activeTab]);


    // --- Tab Content Renderers ---

    const renderInfo = () => {
        if (university.aboutContent) {
            return (
                <div className="prose prose-blue prose-sm max-w-none animate-fadeIn">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{university.name} Overview</h3>
                    <div dangerouslySetInnerHTML={{ __html: university.aboutContent }} />
                </div>
            );
        }

        return (
            <div className="space-y-6 animate-fadeIn">
                <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{university.name} Highlights</h3>
                    <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                        {university.fullTitle} is a premier institute located in {university.location}. It offers world-class education and is accredited by {university.accreditation}. 
                        It has risen to become one of the top choices for students pursuing {university.course}.
                    </p>
                    <div className="border border-gray-200 rounded-lg overflow-hidden">
                        <table className="w-full text-sm text-left">
                            <tbody className="divide-y divide-gray-100">
                                <tr className="bg-gray-50 hover:bg-gray-100 transition"><th className="p-3 text-gray-700 font-semibold w-1/3">Established</th><td className="p-3 text-gray-600">2001</td></tr>
                                <tr className="hover:bg-gray-50 transition"><th className="p-3 text-gray-700 font-semibold">Institute Type</th><td className="p-3 text-gray-600">{university.ownership}</td></tr>
                                <tr className="bg-gray-50 hover:bg-gray-100 transition"><th className="p-3 text-gray-700 font-semibold">Location</th><td className="p-3 text-gray-600">{university.location}</td></tr>
                                <tr className="hover:bg-gray-50 transition"><th className="p-3 text-gray-700 font-semibold">Approved By</th><td className="p-3 text-gray-600">{university.accreditation}</td></tr>
                                <tr className="bg-gray-50 hover:bg-gray-100 transition"><th className="p-3 text-gray-700 font-semibold">Courses Offered</th><td className="p-3 text-gray-600">{university.course}, {university.specialization?.join(", ")}</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <h4 className="text-sm font-bold text-blue-800 mb-2">About {university.shortName}</h4>
                    <p className="text-xs text-blue-700 leading-relaxed">
                        The college provides excellent infrastructure and expert faculty. Rated {university.rating} stars by students, it offers a blend of theoretical knowledge and practical exposure.
                    </p>
                </div>
            </div>
        );
    };

    const renderCourses = () => {
        if (university.coursesContent) {
            return (
                <div className="prose prose-blue prose-sm max-w-none animate-fadeIn">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{university.shortName} Courses & Fees</h3>
                    <div dangerouslySetInnerHTML={{ __html: university.coursesContent }} />
                </div>
            );
        }

        return (
            <div className="animate-fadeIn">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{university.shortName} Courses & Fees 2025</h3>
                <p className="text-sm text-gray-600 mb-4">{university.name} offers various {university.courseLevel} courses.</p>
                <div className="overflow-x-auto border border-gray-200 rounded-lg">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-100 text-gray-700 font-bold uppercase text-xs">
                            <tr>
                                <th className="p-3">Course</th>
                                <th className="p-3">Total Fees</th>
                                <th className="p-3">Mode</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            <tr className="hover:bg-gray-50 transition"><td className="p-3 font-medium text-blue-600">{university.course}</td><td className="p-3">{university.fees}</td><td className="p-3">{university.modeOfStudy}</td></tr>
                            {university.specialization?.map((spec, i) => (
                                 <tr key={i} className="bg-gray-50 hover:bg-gray-100 transition"><td className="p-3 font-medium text-blue-600">{spec}</td><td className="p-3">{university.fees}</td><td className="p-3">{university.modeOfStudy}</td></tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    };

    const renderDynamicTab = (content?: string, title?: string) => {
        if (content) {
            return (
                <div className="prose prose-blue prose-sm max-w-none animate-fadeIn">
                    <div dangerouslySetInnerHTML={{ __html: content }} />
                </div>
            );
        }
        return (
            <div className="flex flex-col items-center justify-center py-12 animate-fadeIn text-center">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                    <i className="fas fa-folder-open text-2xl text-gray-300"></i>
                </div>
                <h3 className="text-gray-900 font-bold mb-1">Content Coming Soon</h3>
                <p className="text-sm text-gray-500 max-w-xs">We are currently updating the {title || 'information'} for {university.name}. Please check back later.</p>
            </div>
        );
    };

    const renderReviews = () => {
        return (
            <div className="space-y-8 animate-fadeIn">
                {/* Review Summary & Form Trigger */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <div>
                        <div className="text-3xl font-bold text-gray-900 mb-1">{university.rating}</div>
                        <div className="flex text-yellow-400 text-sm gap-1 mb-1">
                            {[...Array(5)].map((_, i) => (
                                <i key={i} className={`fas fa-star ${i < Math.floor(parseFloat(university.rating || '0')) ? '' : 'text-gray-200'}`}></i>
                            ))}
                        </div>
                        <div className="text-xs text-gray-500 font-medium">Based on {reviews.length} reviews</div>
                    </div>
                    <button 
                        onClick={() => setShowReviewForm(!showReviewForm)}
                        className="bg-slate-900 text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all"
                    >
                        {showReviewForm ? 'Cancel Review' : 'Write a Review'}
                    </button>
                </div>

                {/* Review Form */}
                <AnimatePresence>
                    {showReviewForm && (
                        <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                        >
                            <div className="p-6 bg-white border-2 border-blue-50 rounded-2xl space-y-4">
                                {reviewSubmitted ? (
                                    <div className="text-center py-4">
                                        <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                                            <i className="fas fa-check"></i>
                                        </div>
                                        <div className="font-bold text-gray-900">Review Submitted!</div>
                                        <div className="text-sm text-gray-500">Your review is pending approval from our team.</div>
                                    </div>
                                ) : (
                                    <>
                                        <div>
                                            <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Rating</label>
                                            <div className="flex gap-2">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <button 
                                                        key={star}
                                                        onClick={() => setReviewRating(star)}
                                                        className={`text-2xl transition-all ${star <= reviewRating ? 'text-yellow-400' : 'text-gray-200'}`}
                                                    >
                                                        <i className="fas fa-star"></i>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Your Review</label>
                                            <textarea 
                                                value={reviewComment}
                                                onChange={(e) => setReviewComment(e.target.value)}
                                                placeholder={`Share your experience with ${university.shortName}...`}
                                                className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-blue-500 min-h-[100px]"
                                            />
                                        </div>
                                        <button 
                                            onClick={() => {
                                                if (!user) {
                                                    alert('Please login to submit a review');
                                                    return;
                                                }
                                                if (!reviewComment.trim()) return;
                                                onAddReview({
                                                    collegeId: university.id,
                                                    userName: user.name,
                                                    userAvatar: user.avatar,
                                                    rating: reviewRating,
                                                    comment: reviewComment
                                                });
                                                setReviewSubmitted(true);
                                                setTimeout(() => {
                                                    setShowReviewForm(false);
                                                    setReviewSubmitted(false);
                                                    setReviewComment('');
                                                }, 3000);
                                            }}
                                            className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
                                        >
                                            Submit Review
                                        </button>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Reviews List */}
                <div className="space-y-6">
                    {reviews.length > 0 ? reviews.map((review) => (
                        <div key={review.id} className="pb-6 border-b border-gray-50 last:border-0 last:pb-0">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-3">
                                    <img 
                                        src={review.userAvatar || `https://ui-avatars.com/api/?name=${review.userName}`} 
                                        alt={review.userName}
                                        className="w-10 h-10 rounded-full object-cover"
                                    />
                                    <div>
                                        <div className="text-sm font-bold text-gray-900">{review.userName}</div>
                                        <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{review.date}</div>
                                    </div>
                                </div>
                                <div className="flex text-yellow-400 text-[10px] gap-0.5">
                                    {[...Array(5)].map((_, i) => <i key={i} className={`fas fa-star ${i < review.rating ? '' : 'text-gray-100'}`}></i>)}
                                </div>
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed">{review.comment}</p>
                        </div>
                    )) : (
                        <div className="text-center py-12 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-100">
                            <div className="text-gray-400 mb-2"><i className="fas fa-comment-slash text-3xl"></i></div>
                            <div className="text-sm font-bold text-gray-500">No reviews yet. Be the first to review!</div>
                        </div>
                    )}
                </div>
            </div>
        );
    };

    const renderApplyModal = () => {
        return (
            <AnimatePresence>
                {showApplyForm && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
                        >
                            <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex justify-between items-center z-10">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900">Apply to {university.shortName}</h2>
                                    <p className="text-sm text-gray-500">Fill in your details to start your application</p>
                                </div>
                                <button 
                                    onClick={() => setShowApplyForm(false)}
                                    className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-all"
                                >
                                    <i className="fas fa-times"></i>
                                </button>
                            </div>

                            <div className="p-8">
                                {applicationSubmitted ? (
                                    <div className="text-center py-12">
                                        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
                                            <i className="fas fa-check"></i>
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
                                        <p className="text-gray-600 mb-8">Your application has been submitted successfully. We will notify you once the university manager reviews your application.</p>
                                        <button 
                                            onClick={() => {
                                                setShowApplyForm(false);
                                                setApplicationSubmitted(false);
                                            }}
                                            className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all"
                                        >
                                            Close
                                        </button>
                                    </div>
                                ) : (
                                    <div className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider">Full Name <span className="text-red-500">*</span></label>
                                                <input 
                                                    type="text"
                                                    value={formData.fullName}
                                                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                                                    onBlur={() => handleBlur('fullName')}
                                                    className={`w-full bg-gray-50 border-2 ${isError('fullName') ? 'border-red-500 bg-red-50' : 'border-transparent focus:border-blue-500 focus:bg-white'} rounded-xl p-4 text-sm transition-all outline-none`}
                                                    placeholder="Enter your full name"
                                                    required
                                                />
                                                {isError('fullName') && <ErrorMsg />}
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider">Email Address <span className="text-red-500">*</span></label>
                                                <input 
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                                    onBlur={() => handleBlur('email')}
                                                    className={`w-full bg-gray-50 border-2 ${isError('email') ? 'border-red-500 bg-red-50' : 'border-transparent focus:border-blue-500 focus:bg-white'} rounded-xl p-4 text-sm transition-all outline-none`}
                                                    placeholder="Enter your email"
                                                    required
                                                />
                                                {isError('email') && <ErrorMsg />}
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider">Father's Name <span className="text-red-500">*</span></label>
                                                <input 
                                                    type="text"
                                                    value={formData.fathersName}
                                                    onChange={(e) => setFormData({...formData, fathersName: e.target.value})}
                                                    onBlur={() => handleBlur('fathersName')}
                                                    className={`w-full bg-gray-50 border-2 ${isError('fathersName') ? 'border-red-500 bg-red-50' : 'border-transparent focus:border-blue-500 focus:bg-white'} rounded-xl p-4 text-sm transition-all outline-none`}
                                                    placeholder="Enter father's name"
                                                    required
                                                />
                                                {isError('fathersName') && <ErrorMsg />}
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider">Mobile Number <span className="text-red-500">*</span></label>
                                                <input 
                                                    type="tel"
                                                    value={formData.mobile}
                                                    onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                                                    onBlur={() => handleBlur('mobile')}
                                                    className={`w-full bg-gray-50 border-2 ${isError('mobile') ? 'border-red-500 bg-red-50' : 'border-transparent focus:border-blue-500 focus:bg-white'} rounded-xl p-4 text-sm transition-all outline-none`}
                                                    placeholder="Enter mobile number"
                                                    required
                                                />
                                                {isError('mobile') && <ErrorMsg />}
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider">City <span className="text-red-500">*</span></label>
                                                <input 
                                                    type="text"
                                                    value={formData.city}
                                                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                                                    onBlur={() => handleBlur('city')}
                                                    className={`w-full bg-gray-50 border-2 ${isError('city') ? 'border-red-500 bg-red-50' : 'border-transparent focus:border-blue-500 focus:bg-white'} rounded-xl p-4 text-sm transition-all outline-none`}
                                                    placeholder="Enter city"
                                                    required
                                                />
                                                {isError('city') && <ErrorMsg />}
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider">Full Address <span className="text-red-500">*</span></label>
                                            <textarea 
                                                value={formData.address}
                                                onChange={(e) => setFormData({...formData, address: e.target.value})}
                                                onBlur={() => handleBlur('address')}
                                                className={`w-full bg-gray-50 border-2 ${isError('address') ? 'border-red-500 bg-red-50' : 'border-transparent focus:border-blue-500 focus:bg-white'} rounded-xl p-4 text-sm transition-all outline-none min-h-[80px]`}
                                                placeholder="Enter your complete address"
                                                required
                                            />
                                            {isError('address') && <ErrorMsg />}
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider">Pincode <span className="text-red-500">*</span></label>
                                                <input 
                                                    type="text"
                                                    value={formData.pincode}
                                                    onChange={(e) => setFormData({...formData, pincode: e.target.value})}
                                                    onBlur={() => handleBlur('pincode')}
                                                    className={`w-full bg-gray-50 border-2 ${isError('pincode') ? 'border-red-500 bg-red-50' : 'border-transparent focus:border-blue-500 focus:bg-white'} rounded-xl p-4 text-sm transition-all outline-none`}
                                                    placeholder="Enter pincode"
                                                    required
                                                />
                                                {isError('pincode') && <ErrorMsg />}
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider">Course Interested In <span className="text-red-500">*</span></label>
                                                <input 
                                                    type="text"
                                                    value={formData.course}
                                                    onChange={(e) => setFormData({...formData, course: e.target.value})}
                                                    onBlur={() => handleBlur('course')}
                                                    className={`w-full bg-gray-50 border-2 ${isError('course') ? 'border-red-500 bg-red-50' : 'border-transparent focus:border-blue-500 focus:bg-white'} rounded-xl p-4 text-sm transition-all outline-none`}
                                                    placeholder="Enter course name"
                                                    required
                                                />
                                                {isError('course') && <ErrorMsg />}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider">Last Exam Status <span className="text-red-500">*</span></label>
                                                <select 
                                                    value={formData.lastExamStatus}
                                                    onChange={(e) => setFormData({...formData, lastExamStatus: e.target.value as 'Passed' | 'Appearing'})}
                                                    onBlur={() => handleBlur('lastExamStatus')}
                                                    className={`w-full bg-gray-50 border-2 ${isError('lastExamStatus') ? 'border-red-500 bg-red-50' : 'border-transparent focus:border-blue-500 focus:bg-white'} rounded-xl p-4 text-sm transition-all outline-none appearance-none`}
                                                    required
                                                >
                                                    <option value="Passed">Passed</option>
                                                    <option value="Appearing">Appearing</option>
                                                </select>
                                                {isError('lastExamStatus') && <ErrorMsg />}
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider">Last Percentage/CGPA <span className="text-red-500">*</span></label>
                                                <input 
                                                    type="text"
                                                    value={formData.lastPercentage}
                                                    onChange={(e) => setFormData({...formData, lastPercentage: e.target.value})}
                                                    onBlur={() => handleBlur('lastPercentage')}
                                                    className={`w-full bg-gray-50 border-2 ${isError('lastPercentage') ? 'border-red-500 bg-red-50' : 'border-transparent focus:border-blue-500 focus:bg-white'} rounded-xl p-4 text-sm transition-all outline-none`}
                                                    placeholder="e.g. 85% or 8.5"
                                                    required
                                                />
                                                {isError('lastPercentage') && <ErrorMsg />}
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider">Entrance Exam <span className="text-red-500">*</span></label>
                                                <input 
                                                    type="text"
                                                    value={formData.entranceExam}
                                                    onChange={(e) => setFormData({...formData, entranceExam: e.target.value})}
                                                    onBlur={() => handleBlur('entranceExam')}
                                                    className={`w-full bg-gray-50 border-2 ${isError('entranceExam') ? 'border-red-500 bg-red-50' : 'border-transparent focus:border-blue-500 focus:bg-white'} rounded-xl p-4 text-sm transition-all outline-none`}
                                                    placeholder="e.g. JEE, CAT, MAT or N/A"
                                                    required
                                                />
                                                {isError('entranceExam') && <ErrorMsg />}
                                            </div>
                                        </div>

                                        <div className="pt-4">
                                            <button 
                                                onClick={() => {
                                                    const fieldLabels: Record<string, string> = {
                                                        fullName: 'Full Name',
                                                        email: 'Email Address',
                                                        fathersName: "Father's Name",
                                                        mobile: 'Mobile Number',
                                                        city: 'City',
                                                        address: 'Full Address',
                                                        pincode: 'Pincode',
                                                        course: 'Course Interested In',
                                                        lastPercentage: 'Last Percentage/CGPA',
                                                        entranceExam: 'Entrance Exam'
                                                    };

                                                    let firstErrorField = null;
                                                    const newTouched: Record<string, boolean> = {};

                                                    for (const key of Object.keys(fieldLabels)) {
                                                        const value = (formData as any)[key];
                                                        newTouched[key] = true;
                                                        if (!value || !value.toString().trim()) {
                                                            if (!firstErrorField) firstErrorField = fieldLabels[key];
                                                        }
                                                    }

                                                    setTouched(newTouched);

                                                    if (firstErrorField) {
                                                        alert(`${firstErrorField} is not filled please filled first`);
                                                        return;
                                                    }

                                                    onApplyNow({
                                                        ...formData,
                                                        userId: user?.id || 0,
                                                        collegeId: university.id,
                                                        collegeName: university.shortName
                                                    });
                                                    setApplicationSubmitted(true);
                                                }}
                                                className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 flex items-center justify-center gap-2"
                                            >
                                                Submit Application <i className="fas fa-paper-plane"></i>
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        );
    };

    const renderCompare = () => {
        const otherUniversities = universities.filter(u => u.id.toString() !== university.id.toString());

        const handleStartComparison = async (targetId: string | number) => {
            const targetUni = universities.find(u => u.id.toString() === targetId.toString());
            if (!targetUni) return;

            setCompareWithId(targetId);
            setIsComparing(true);
            setComparisonData(null);
            setCompareError('');

            const prompt = `Compare ${university.name} and ${targetUni.name} for online courses. 
            Return a valid JSON object (no markdown formatting, no code blocks) with the following structure:
            {
                "university1": "${university.name}",
                "university2": "${targetUni.name}",
                "comparisonPoints": [
                    { "parameter": "Approvals", "val1": "short text", "val2": "short text", "winner": 1 },
                    { "parameter": "Fees", "val1": "short text", "val2": "short text", "winner": 2 },
                    { "parameter": "Placements", "val1": "short text", "val2": "short text", "winner": 0 },
                    { "parameter": "Eligibility", "val1": "short text", "val2": "short text", "winner": 1 },
                    { "parameter": "Student Rating", "val1": "short text", "val2": "short text", "winner": 2 }
                ],
                "conclusion": "A short distinct conclusion paragraph highlighting the better choice for specific needs.",
                "winner": "Name of the overall better university or 'Both are equal'"
            }`;

            try {
                const responseText = await generateAIResponse(prompt);
                const cleanedText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
                const data: ComparisonData = JSON.parse(cleanedText);
                setComparisonData(data);
                if (user) {
                    onAction('brochure', `Compared ${university.shortName} with ${targetUni.shortName}`, 'AI Comparison Generated');
                }
            } catch (err) {
                console.error("Failed to parse AI response", err);
                setCompareError("We faced a glitch analyzing these universities. Please try again.");
            } finally {
                setIsComparing(false);
            }
        };

        return (
            <div className="space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-b border-gray-100 pb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Compare {university.shortName}</h2>
                        <p className="text-gray-500 text-sm">Select another university to see a detailed AI-powered comparison</p>
                    </div>
                    <div className="w-full md:w-64">
                        <select 
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={(e) => e.target.value && handleStartComparison(e.target.value)}
                            value={compareWithId || ''}
                        >
                            <option value="">Select University to Compare</option>
                            {otherUniversities.map(u => (
                                <option key={u.id} value={u.id}>{u.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {isComparing && (
                    <div className="flex flex-col items-center justify-center py-20 space-y-4">
                        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-gray-600 font-medium animate-pulse">AI is analyzing comparison points...</p>
                    </div>
                )}

                {compareError && (
                    <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-xl text-center">
                        <i className="fas fa-exclamation-circle mr-2"></i> {compareError}
                        <button onClick={() => compareWithId && handleStartComparison(compareWithId)} className="ml-4 underline font-bold">Try Again</button>
                    </div>
                )}

                {comparisonData && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-8"
                    >
                        {/* Comparison Results */}
                        <div className="overflow-hidden border border-gray-200 rounded-2xl shadow-sm bg-white">
                            {/* Header Row */}
                            <div className="grid grid-cols-2 md:grid-cols-3 bg-gray-900 text-white">
                                <div className="hidden md:flex p-4 text-xs font-bold text-gray-400 uppercase tracking-wider items-center justify-center">Parameter</div>
                                <div className="p-4 text-center border-l border-white/10 bg-blue-900/20">
                                    <div className="text-[10px] text-blue-300 font-bold uppercase mb-1">University A</div>
                                    <div className="text-sm font-bold truncate">{comparisonData.university1}</div>
                                </div>
                                <div className="p-4 text-center border-l border-white/10 bg-indigo-900/20">
                                    <div className="text-[10px] text-indigo-300 font-bold uppercase mb-1">University B</div>
                                    <div className="text-sm font-bold truncate">{comparisonData.university2}</div>
                                </div>
                            </div>

                            {/* Data Rows */}
                            <div className="divide-y divide-gray-100">
                                {comparisonData.comparisonPoints.map((point, idx) => (
                                    <div key={idx} className="flex flex-col md:grid md:grid-cols-3 group hover:bg-gray-50 transition-colors">
                                        {/* Parameter Name (Mobile: Full width header) */}
                                        <div className="p-3 md:p-4 bg-gray-50/50 md:bg-transparent flex items-center gap-2 md:justify-center border-b md:border-b-0 border-gray-100">
                                            <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-blue-600 border border-gray-100">
                                                <i className={`fas ${getParamIcon(point.parameter)} text-xs`}></i>
                                            </div>
                                            <span className="text-xs font-bold text-gray-900 uppercase tracking-wider md:hidden">{point.parameter}</span>
                                            <span className="text-sm font-medium text-gray-600 hidden md:block">{point.parameter}</span>
                                        </div>

                                        {/* Values (Mobile: Side by side) */}
                                        <div className="flex md:contents">
                                            <div className={`flex-1 p-4 text-center text-sm border-l border-gray-100 flex flex-col items-center justify-center gap-1 min-h-[80px] ${point.winner === 1 ? 'bg-green-50/30' : ''}`}>
                                                <span className={point.winner === 1 ? 'font-bold text-gray-900' : 'text-gray-600'}>{point.val1}</span>
                                                {point.winner === 1 && (
                                                    <span className="text-[10px] font-bold text-green-600 flex items-center gap-1">
                                                        <i className="fas fa-check-circle"></i> Better
                                                    </span>
                                                )}
                                            </div>
                                            <div className={`flex-1 p-4 text-center text-sm border-l border-gray-100 flex flex-col items-center justify-center gap-1 min-h-[80px] ${point.winner === 2 ? 'bg-green-50/30' : ''}`}>
                                                <span className={point.winner === 2 ? 'font-bold text-gray-900' : 'text-gray-600'}>{point.val2}</span>
                                                {point.winner === 2 && (
                                                    <span className="text-[10px] font-bold text-green-600 flex items-center gap-1">
                                                        <i className="fas fa-check-circle"></i> Better
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Conclusion Card */}
                        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-10">
                                <i className="fas fa-robot text-6xl md:text-8xl rotate-12"></i>
                            </div>
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                                        <i className="fas fa-lightbulb text-yellow-300"></i>
                                    </div>
                                    <h3 className="text-lg md:text-xl font-bold">AI Verdict</h3>
                                </div>
                                <p className="text-blue-50 leading-relaxed mb-6 text-base md:text-lg italic">
                                    "{comparisonData.conclusion}"
                                </p>
                                <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4 bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/10">
                                    <span className="text-xs font-medium opacity-80 uppercase tracking-widest">Overall Winner:</span>
                                    <span className="text-lg md:text-xl font-black text-yellow-300">{comparisonData.winner}</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {!comparisonData && !isComparing && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {otherUniversities.slice(0, 4).map(u => (
                            <div 
                                key={u.id} 
                                onClick={() => handleStartComparison(u.id)}
                                className="p-4 border border-gray-100 rounded-xl hover:border-blue-200 hover:bg-blue-50 transition cursor-pointer flex items-center justify-between group"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-white rounded shadow-sm flex items-center justify-center font-bold text-blue-600 border border-gray-100">
                                        {u.shortName}
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-gray-900">{university.shortName} vs {u.shortName}</h4>
                                        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Compare Now</p>
                                    </div>
                                </div>
                                <i className="fas fa-chevron-right text-gray-300 group-hover:text-blue-500 transition-colors"></i>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );
    };

    const getParamIcon = (param: string) => {
        const p = param.toLowerCase();
        if (p.includes('approval')) return 'fa-certificate';
        if (p.includes('fee')) return 'fa-indian-rupee-sign';
        if (p.includes('placement')) return 'fa-briefcase';
        if (p.includes('eligibility')) return 'fa-user-check';
        if (p.includes('rating')) return 'fa-star';
        return 'fa-info-circle';
    };

    const renderTabContent = () => {
        switch(activeTab) {
            case 'Info': return renderInfo();
            case 'Courses & Fees': return renderCourses();
            case 'Admission 2026': return renderDynamicTab(university.admissionContent, 'Admission');
            case 'CutOff': return renderDynamicTab(university.cutOffContent, 'CutOff');
            case 'Placement': return renderDynamicTab(university.placementContent, 'Placement');
            case 'Ranking': return renderDynamicTab(university.rankingContent, 'Ranking');
            case 'Scholarship': return renderDynamicTab(university.scholarshipContent, 'Scholarship');
            case 'Faculty': return renderDynamicTab(university.facultyContent, 'Faculty');
            case 'News & Articles': return renderDynamicTab(university.newsContent, 'News & Articles');
            case 'Hostel': return renderDynamicTab(university.hostelContent, 'Hostel');
            case 'Q&A': return renderDynamicTab(university.qaContent, 'Q&A');
            case 'Reviews': return renderReviews();
            case 'Gallery': return renderDynamicTab(undefined, 'Gallery');
            case 'College Compare': return renderCompare();
            default: return renderDynamicTab(undefined, activeTab); 
        }
    };

    return (
        <div className="bg-gray-100 min-h-screen font-inter pb-12">
            {/* Breadcrumb / Back Navigation */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-[1280px] mx-auto px-4 py-2 text-xs text-gray-500 flex items-center gap-2">
                    <span className="cursor-pointer hover:text-blue-600" onClick={onBack}>Home</span>
                    <i className="fas fa-chevron-right text-[10px]"></i>
                    <span className="cursor-pointer hover:text-blue-600">Universities</span>
                    <i className="fas fa-chevron-right text-[10px]"></i>
                    <span className="text-gray-800 font-medium">{university.name}</span>
                </div>
            </div>

            {/* Cover & Header Section */}
            <div className="bg-[#334155] text-white relative">
                {/* Cover Image Background */}
                <div className="absolute inset-0 overflow-hidden opacity-10">
                    <img src={university.imageUrl || null} alt="Cover" className="w-full h-full object-cover" />
                </div>
                
                <div className="max-w-[1280px] mx-auto px-4 py-8 relative z-10">
                    <div className="flex flex-col md:flex-row gap-6 items-start">
                        {/* Profile Image */}
                        <div className="w-24 h-24 md:w-32 md:h-32 bg-white rounded-full p-1 flex-shrink-0 shadow-lg border-4 border-white/10 mx-auto md:mx-0 flex items-center justify-center overflow-hidden">
                            {university.logoUrl ? (
                                <img src={university.logoUrl || null} alt="Logo" className="w-full h-full object-contain rounded-full border-2 border-gray-100" />
                            ) : (
                                <span className={`text-2xl font-bold ${university.color}`}>{university.shortName}</span>
                            )}
                        </div>

                        {/* College Info */}
                        <div className="flex-1 text-center md:text-left">
                            <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-2">
                                {university.fullTitle}: Admission 2025, Fees, Courses, Ranking
                            </h1>
                            
                            <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 text-sm text-gray-300 mb-6">
                                <div className="flex items-center gap-1">
                                    <i className="fas fa-map-marker-alt"></i> {university.location}
                                </div>
                                <div className="hidden md:block w-px h-3 bg-gray-500"></div>
                                <div className="flex items-center gap-1">
                                    <i className="far fa-calendar-alt"></i> {university.accreditation}
                                </div>
                                <div className="hidden md:block w-px h-3 bg-gray-500"></div>
                                <div className="flex items-center gap-1">
                                    <i className="fas fa-university"></i> {university.ownership}
                                </div>
                            </div>
                        </div>

                        {/* Rating & Actions */}
                        <div className="flex flex-col items-center md:items-end gap-4 min-w-[200px]">
                            <div className="flex flex-col items-center md:items-end">
                                <div className="flex items-center gap-1">
                                    <span className="text-3xl font-bold">{university.rating}</span>
                                    <div className="flex text-yellow-400 text-sm">
                                        <i className="fas fa-star"></i>
                                        <i className="fas fa-star"></i>
                                        <i className="fas fa-star"></i>
                                        <i className="fas fa-star"></i>
                                        <i className="fas fa-star-half-alt"></i>
                                    </div>
                                </div>
                                <span className="text-sm text-gray-300 underline cursor-pointer hover:text-white transition">({university.reviews} Reviews)</span>
                            </div>

                            <div className="flex gap-3">
                                <button 
                                    onClick={handleApplyClick}
                                    className="px-4 py-2 border border-white rounded-full text-sm font-medium hover:bg-white/10 transition"
                                >
                                    Will You Get In
                                </button>
                                <button 
                                    onClick={() => onAction('contact', `${university.shortName} Contact Details`, 'Viewed contact information')}
                                    className="px-4 py-2 bg-transparent border border-white rounded-full text-sm font-medium hover:bg-white hover:text-gray-900 transition"
                                >
                                    Get Contact Details
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {renderApplyModal()}

            {/* Sticky Tabs Navigation with Drag-to-Scroll */}
            <div className="bg-white border-b border-gray-200 sticky top-[72px] z-40 shadow-sm">
                <div className="max-w-[1280px] mx-auto px-4">
                    <div 
                        ref={tabsRef}
                        className={`flex overflow-x-auto no-scrollbar gap-6 md:gap-8 text-sm font-medium text-gray-600 select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
                        onMouseDown={handleMouseDown}
                        onMouseLeave={handleMouseLeave}
                        onMouseUp={handleMouseUp}
                        onMouseMove={handleMouseMove}
                    >
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                data-tab={tab}
                                onClick={() => !isMoved && setActiveTab(tab)}
                                className={`py-3 whitespace-nowrap border-b-2 transition-colors px-1 ${
                                    activeTab === tab 
                                    ? 'border-blue-600 text-blue-600 font-bold' 
                                    : 'border-transparent hover:text-blue-600 hover:border-gray-300'
                                }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="max-w-[1280px] mx-auto px-4 py-6">
                <div className="flex flex-col lg:flex-row gap-6">
                    
                    {/* Left Content Column */}
                    <div className="flex-1 min-w-0">
                        {/* Author Info */}
                        <div className="flex items-center gap-3 mb-6">
                            <img src="https://randomuser.me/api/portraits/women/65.jpg" alt="Author" className="w-10 h-10 rounded-full object-cover border border-gray-200" />
                            <div>
                                <div className="flex items-center gap-2">
                                    <h4 className="text-sm font-bold text-orange-600 hover:underline cursor-pointer">Aashlesha Mishra</h4>
                                    <i className="fas fa-check-circle text-green-500 text-xs" title="Verified Author"></i>
                                </div>
                                <p className="text-xs text-gray-500">Updated on - Nov 17, 2025</p>
                            </div>
                        </div>

                         {/* Dynamic Tab Content Area */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 min-h-[400px]">
                            {renderTabContent()}
                        </div>
                    </div>

                    {/* Right Sidebar */}
                    <aside className="w-full lg:w-[340px] flex-shrink-0 space-y-6">
                        
                        {/* Interested Widget */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                            <h3 className="font-bold text-gray-900 mb-4">Are You Interested in this College?</h3>
                            <div className="space-y-3">
                                <button 
                                    onClick={handleApplyClick}
                                    className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-lg transition shadow-md flex items-center justify-between px-4 group"
                                >
                                    <span>Apply Now</span>
                                    <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                                </button>
                                <button 
                                    onClick={() => onBrochureDownload(university.id)}
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition shadow-md flex items-center justify-between px-4 group"
                                >
                                    <span>Download Brochure</span>
                                    <i className="fas fa-download group-hover:translate-y-1 transition-transform"></i>
                                </button>
                            </div>
                        </div>

                        {/* Ad / Comparison Widget */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                            <div className="bg-gray-100 p-2 text-xs text-center text-gray-500 uppercase tracking-wide">Featured Comparison</div>
                            <div className="p-4">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 bg-red-600 text-white rounded flex items-center justify-center font-bold text-xs">CU</div>
                                    <div>
                                        <h4 className="font-bold text-sm text-gray-900">Chandigarh University</h4>
                                        <p className="text-xs text-gray-500">Mohali, Punjab</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => onAction('application', 'Applied to Chandigarh University', 'From sidebar ad')}
                                    className="w-full border border-red-500 text-red-500 hover:bg-red-50 font-bold py-2 rounded text-sm transition"
                                >
                                    Apply Now
                                </button>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default CollegeProfile;