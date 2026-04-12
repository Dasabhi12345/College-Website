import React, { useEffect, useState } from 'react';
import { mentorsData } from '../data/mentorsData';
import { UserActivity, Mentor, Review, User } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface MentorProfilePageProps {
    mentorId: string | number;
    onBack: () => void;
    onAction: (type: UserActivity['type'], title: string, details?: string) => void;
    mentors: Mentor[];
    bookingSuccess?: boolean;
    onResetBookingSuccess?: () => void;
    lastBookingDetails?: any;
    hasActiveBooking?: boolean;
    reviews: Review[];
    onAddReview: (review: Omit<Review, 'id' | 'date' | 'status'>) => void;
    user: User | null;
}

const MentorProfilePage: React.FC<MentorProfilePageProps> = ({ 
    mentorId, 
    onBack, 
    onAction, 
    mentors, 
    bookingSuccess, 
    onResetBookingSuccess,
    lastBookingDetails,
    hasActiveBooking,
    reviews,
    onAddReview,
    user
}) => {
    const mentor = mentors.find(m => m.id === mentorId);
    const [bookingStep, setBookingStep] = useState(0); // 0: none, 1: date, 2: success
    const [activeTab, setActiveTab] = useState<'about' | 'expertise' | 'reviews'>('about');
    const [isBookingOpen, setIsBookingOpen] = useState(false);
    
    const [reviewRating, setReviewRating] = useState(5);
    const [reviewComment, setReviewComment] = useState('');
    const [showReviewForm, setShowReviewForm] = useState(false);
    const [reviewSubmitted, setReviewSubmitted] = useState(false);
    
    useEffect(() => {
        if (bookingSuccess) {
            setBookingStep(2);
            setIsBookingOpen(true);
        }
    }, [bookingSuccess]);

    const [selectedMode, setSelectedMode] = useState<'video' | 'audio'>('video');
    
    const dates = [
        { day: 'Tom', date: '28', month: 'Apr' },
        { day: 'Fri', date: '29', month: 'Apr' },
        { day: 'Sat', date: '30', month: 'Apr' },
        { day: 'Sun', date: '01', month: 'May' }
    ];
    const times = ["10:00 AM", "11:30 AM", "2:00 PM", "3:30 PM", "4:30 PM", "6:00 PM"];

    const [selectedDate, setSelectedDate] = useState<string>(dates[0].date);
    const [selectedTime, setSelectedTime] = useState<string>(times[2]);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [mentorId]);

    const handleConfirmBooking = () => {
        const bookingDetails = JSON.stringify({
            mode: selectedMode,
            date: `${selectedDate}th`,
            time: selectedTime,
            mentorName: mentor?.name,
            mentorId: mentor?.id
        });
        onAction('consultation', `Booked ${selectedMode} with ${mentor?.name}`, bookingDetails);
        setBookingStep(2);
    };

    if (!mentor) return <div className="flex items-center justify-center h-screen">Mentor not found</div>;

    const expertise = mentor.expertise ? mentor.expertise.split(',').map(s => s.trim()) : ["Career Counseling", "University Selection", "Application Review", "Scholarship Guidance"];
    const languages = mentor.language ? mentor.language.split(',').map(s => s.trim()) : ["English", "Hindi"];

    return (
        <div className="bg-white min-h-screen pb-32 font-inter selection:bg-blue-100 overflow-x-hidden">
            {/* Professional Header Section */}
            <div className="bg-slate-900 text-white pt-8 pb-16 md:pt-12 md:pb-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="max-w-[1200px] mx-auto px-4 md:px-6 relative z-10">
                    <button 
                        onClick={onBack} 
                        className="mb-6 md:mb-8 flex items-center gap-2 text-slate-300 hover:text-white transition-colors text-sm font-bold"
                    >
                        <i className="fas fa-arrow-left"></i> Back to Mentors
                    </button>
                    
                    <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-start text-center md:text-left">
                        <div className="relative shrink-0">
                            <img 
                                src={mentor.image || 'https://ui-avatars.com/api/?name=' + mentor.name} 
                                alt={mentor.name} 
                                className="w-28 h-28 md:w-40 md:h-40 rounded-2xl object-cover border-4 border-white/10 shadow-xl"
                            />
                            <div className="absolute -bottom-1 -right-1 md:-bottom-2 md:-right-2 bg-green-500 w-5 h-5 md:w-6 md:h-6 rounded-full border-4 border-slate-900"></div>
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center justify-center md:justify-start gap-2 md:gap-3 mb-1 md:mb-2">
                                <h1 className="text-2xl md:text-4xl font-bold tracking-tight">{mentor.name}</h1>
                                <i className="fas fa-check-circle text-blue-400 text-sm md:text-base"></i>
                            </div>
                            <p className="text-blue-300 text-base md:text-lg font-semibold mb-4">{mentor.role}</p>
                            <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-4 text-xs md:text-sm">
                                <span className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
                                    <i className="fas fa-star text-yellow-400"></i> {mentor.rating} Rating
                                </span>
                                <span className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
                                    <i className="fas fa-briefcase text-blue-300"></i> {mentor.experience} Exp.
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-[1200px] mx-auto px-4 md:px-6 -mt-6 md:-mt-8 relative z-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
                    {/* Left Column: Info */}
                    <div className="lg:col-span-8 space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="flex border-b border-gray-100">
                                {(['about', 'expertise', 'reviews'] as const).map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`flex-1 md:flex-none md:px-8 py-4 text-sm font-bold capitalize transition-all relative ${activeTab === tab ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                                    >
                                        {tab}
                                        {activeTab === tab && (
                                            <motion.div 
                                                layoutId="activeTab"
                                                className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600" 
                                            />
                                        )}
                                    </button>
                                ))}
                            </div>
                            <div className="p-6 md:p-8">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activeTab}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        {activeTab === 'about' && (
                                            <div className="space-y-6">
                                                <p className="text-gray-600 leading-relaxed text-lg">
                                                    {mentor.about || `I am a dedicated education counselor with over ${mentor.experience} of experience. I have successfully mentored over 1,000 students across various domains including engineering, management, and arts.`}
                                                </p>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                                                        <div className="text-xs font-bold text-gray-400 uppercase mb-1">Education</div>
                                                        <div className="text-gray-900 font-semibold">{mentor.education}</div>
                                                    </div>
                                                    <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                                                        <div className="text-xs font-bold text-gray-400 uppercase mb-1">Languages</div>
                                                        <div className="text-gray-900 font-semibold">{languages.join(", ")}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {activeTab === 'expertise' && (
                                            <div className="flex flex-wrap gap-2">
                                                {expertise.map((tag, idx) => (
                                                    <span key={idx} className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold border border-blue-100">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}

                                        {activeTab === 'reviews' && (
                                            <div className="space-y-8">
                                                {/* Review Summary & Form Trigger */}
                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                                                    <div>
                                                        <div className="text-3xl font-bold text-gray-900 mb-1">{mentor.rating}</div>
                                                        <div className="flex text-yellow-400 text-sm gap-1 mb-1">
                                                            {[...Array(5)].map((_, i) => <i key={i} className={`fas fa-star ${i < Math.floor(parseFloat(mentor.rating)) ? '' : 'text-gray-200'}`}></i>)}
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
                                                                                placeholder="Share your experience with this mentor..."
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
                                                                                    mentorId: mentor.id,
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
                                        )}
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Booking */}
                    <div className="lg:col-span-4">
                        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-24">
                            <h3 className="text-xl font-bold text-gray-900 mb-6">Book a Session</h3>
                            
                            {hasActiveBooking ? (
                                <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl mb-6">
                                    <div className="flex items-center gap-2 text-amber-700 font-bold text-sm mb-1">
                                        <i className="fas fa-exclamation-circle"></i> Active Booking Found
                                    </div>
                                    <p className="text-xs text-amber-600">
                                        You already have a pending consultation. Please complete it before booking another.
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-4 mb-6">
                                    <button 
                                        onClick={() => setSelectedMode('video')}
                                        className={`w-full flex items-center gap-4 p-4 border-2 rounded-xl transition-all ${selectedMode === 'video' ? 'border-blue-600 bg-blue-50' : 'border-gray-100 hover:border-blue-200'}`}
                                    >
                                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${selectedMode === 'video' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                                            <i className="fas fa-video"></i>
                                        </div>
                                        <div className="text-left">
                                            <div className="font-bold text-gray-900 text-sm">Video Call</div>
                                            <div className="text-xs text-gray-500">30 Mins • Free</div>
                                        </div>
                                    </button>
                                    <button 
                                        onClick={() => setSelectedMode('audio')}
                                        className={`w-full flex items-center gap-4 p-4 border-2 rounded-xl transition-all ${selectedMode === 'audio' ? 'border-blue-600 bg-blue-50' : 'border-gray-100 hover:border-blue-200'}`}
                                    >
                                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${selectedMode === 'audio' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                                            <i className="fas fa-phone-alt"></i>
                                        </div>
                                        <div className="text-left">
                                            <div className="font-bold text-gray-900 text-sm">Audio Call</div>
                                            <div className="text-xs text-gray-500">20 Mins • Free</div>
                                        </div>
                                    </button>
                                </div>
                            )}

                            <button 
                                onClick={() => !hasActiveBooking && setIsBookingOpen(true)}
                                disabled={hasActiveBooking}
                                className={`w-full font-bold py-4 rounded-xl transition-all ${hasActiveBooking ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-100'}`}
                            >
                                {hasActiveBooking ? 'Booking Restricted' : 'Select Time Slot'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile/Tablet Sticky Action Bar */}
            <div className="lg:hidden fixed bottom-16 left-0 w-full bg-white/80 backdrop-blur-md border-t border-gray-100 p-4 z-[100] flex items-center justify-between gap-4 shadow-[0_-8px_30px_rgba(0,0,0,0.04)]">
                <div className="flex-1">
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Consultation</div>
                    <div className="text-sm font-bold text-gray-900">Free • 30 Mins</div>
                </div>
                <button 
                    onClick={() => !hasActiveBooking && setIsBookingOpen(true)}
                    disabled={hasActiveBooking}
                    className={`px-6 py-3 rounded-xl font-bold text-sm transition-all active:scale-95 ${hasActiveBooking ? 'bg-gray-100 text-gray-400' : 'bg-blue-600 text-white shadow-lg shadow-blue-100'}`}
                >
                    {hasActiveBooking ? 'Restricted' : 'Book Now'}
                </button>
            </div>

            {/* Booking Modal / Drawer */}
            <AnimatePresence>
                {isBookingOpen && (
                    <div className="fixed inset-0 z-[110] flex items-end md:items-center justify-center p-0 md:p-6">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsBookingOpen(false)}
                            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                        />
                        <motion.div 
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="relative w-full max-w-lg bg-white rounded-t-[32px] md:rounded-3xl shadow-2xl overflow-hidden mb-16 md:mb-0"
                        >
                            <div className="p-6 sm:p-8 max-h-[85vh] overflow-y-auto no-scrollbar">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-xl font-bold text-gray-900 tracking-tight">
                                        {bookingStep === 2 ? 'Booking Confirmed' : 'Select Time Slot'}
                                    </h3>
                                    <button 
                                        onClick={() => setIsBookingOpen(false)} 
                                        className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:text-gray-900 transition-all"
                                    >
                                        <i className="fas fa-times"></i>
                                    </button>
                                </div>

                                {bookingStep < 2 && (
                                    <div className="space-y-6">
                                        {/* Mode Selection (Mobile/Tablet) */}
                                        <div className="lg:hidden">
                                            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">Consultation Mode</div>
                                            <div className="grid grid-cols-2 gap-3">
                                                <button 
                                                    onClick={() => setSelectedMode('video')}
                                                    className={`flex items-center justify-center gap-2 p-3 border-2 rounded-xl transition-all ${selectedMode === 'video' ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-100 text-gray-500'}`}
                                                >
                                                    <i className="fas fa-video"></i>
                                                    <span className="text-xs font-bold">Video</span>
                                                </button>
                                                <button 
                                                    onClick={() => setSelectedMode('audio')}
                                                    className={`flex items-center justify-center gap-2 p-3 border-2 rounded-xl transition-all ${selectedMode === 'audio' ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-100 text-gray-500'}`}
                                                >
                                                    <i className="fas fa-phone-alt"></i>
                                                    <span className="text-xs font-bold">Audio</span>
                                                </button>
                                            </div>
                                        </div>

                                        {/* Date Selection */}
                                        <div>
                                            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">Select Date</div>
                                            <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                                                {dates.map((d) => (
                                                    <button 
                                                        key={d.date}
                                                        onClick={() => setSelectedDate(d.date)}
                                                        className={`flex-shrink-0 w-16 h-20 rounded-2xl flex flex-col items-center justify-center border-2 transition-all ${selectedDate === d.date ? 'border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-100' : 'border-gray-100 bg-gray-50 text-gray-600 hover:border-blue-200'}`}
                                                    >
                                                        <span className="text-[10px] font-bold uppercase mb-1 opacity-70">{d.month}</span>
                                                        <span className="text-xl font-bold">{d.date}</span>
                                                        <span className="text-[10px] font-bold opacity-60">{d.day}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Time Selection */}
                                        <div>
                                            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">Select Time</div>
                                            <div className="grid grid-cols-3 gap-3">
                                                {times.map((t) => (
                                                    <button 
                                                        key={t}
                                                        onClick={() => setSelectedTime(t)}
                                                        className={`py-3 rounded-xl text-xs font-bold border-2 transition-all ${selectedTime === t ? 'border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-100' : 'border-gray-100 bg-gray-50 text-gray-600 hover:border-blue-200'}`}
                                                    >
                                                        {t}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <button 
                                            onClick={handleConfirmBooking}
                                            className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 text-sm mt-4"
                                        >
                                            Confirm {selectedMode} Booking
                                        </button>
                                    </div>
                                )}

                                {bookingStep === 2 && (
                                    <div className="text-center py-8">
                                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                                            <i className="fas fa-check text-3xl"></i>
                                        </div>
                                        <h4 className="text-2xl font-bold text-gray-900 mb-2">Booking Successful!</h4>
                                        <p className="text-gray-500 mb-8 text-sm leading-relaxed">
                                            Your session with <span className="text-gray-900 font-bold">{mentor.name}</span> is confirmed for {selectedDate}th at {selectedTime}.
                                        </p>
                                        
                                        <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-left space-y-4">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-blue-600 shadow-sm">
                                                    <i className="fas fa-calendar-alt"></i>
                                                </div>
                                                <div className="text-sm font-bold text-gray-900">Added to your calendar</div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-indigo-600 shadow-sm">
                                                    <i className="fas fa-link"></i>
                                                </div>
                                                <div className="text-sm font-bold text-gray-900">Meeting link sent to email</div>
                                            </div>
                                        </div>

                                        <button 
                                            onClick={() => {
                                                setIsBookingOpen(false);
                                                setBookingStep(0);
                                                if (onResetBookingSuccess) onResetBookingSuccess();
                                            }} 
                                            className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition-all text-sm"
                                        >
                                            Done
                                        </button>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MentorProfilePage;
