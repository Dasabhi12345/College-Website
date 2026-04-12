import React, { useState, useEffect } from 'react';
import { User, UserActivity, University, NewsItem, SEOSettings, SiteSettings, UserRole, Coupon, FeatureItem, SocialExperimentItem, AppItem, YoutubeLinkItem, NewItem, StaticPage, AppNotification, Mentor, Review, CollegeApplication } from './types';
import { initialUniversities } from './data/universityData';
import { newsItems as initialNews } from './data/newsData';
import { mentorsData as initialMentors } from './data/mentorsData';
import { initialReviews } from './data/reviewsData';
import Header from './components/Header';
import MobileMenu from './components/MobileMenu';
import Hero from './components/Hero';
import CourseSection from './components/CourseSection';
import FeaturesSection from './components/FeaturesSection';
import UniversitySection from './components/UniversitySection';
import MentorsSection from './components/MentorsSection';
import PartnersSection from './components/PartnersSection';
import NewsSection from './components/NewsSection';
import Footer from './components/Footer';
import BottomNav from './components/BottomNav';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import SliderSection from './components/SliderSection';
import DynamicSections from './components/DynamicSections';
import CollegeProfile from './pages/CollegeProfile';
import MentorsPage from './pages/MentorsPage';
import MentorProfilePage from './pages/MentorProfilePage';
import AllCollegesPage from './pages/AllCollegesPage';
import AllNewsPage from './pages/AllNewsPage';
import NewsPostPage from './pages/NewsPostPage';
import LoginPage from './pages/LoginPage';
import AdminLoginPage from './pages/AdminLoginPage';
import SignupPage from './pages/SignupPage';
import ComparePage from './pages/ComparePage';
import JobPortalPage from './pages/JobPortalPage';
import InternshipPortalPage from './pages/InternshipPortalPage';
import VirtualExpoPage from './pages/VirtualExpoPage';
import CareerFinderPage from './pages/CareerFinderPage';
import EducationLoansPage from './pages/EducationLoansPage';
import ROICalculatorPage from './pages/ROICalculatorPage';
import PostAdmissionPage from './pages/PostAdmissionPage';
import VerifyUniversityPage from './pages/VerifyUniversityPage';
import UserProfilePage from './pages/UserProfilePage';
import AdminDashboard from './pages/AdminDashboard';
import CouponsPage from './pages/CouponsPage';
import FeaturesPage from './pages/FeaturesPage';
import ExperimentsPage from './pages/ExperimentsPage';
import AppsPage from './pages/AppsPage';
import YoutubePage from './pages/YoutubePage';
import StaticPageContent from './components/StaticPageContent';
import SearchPage from './pages/SearchPage';
import MentorDashboard from './pages/MentorDashboard';
import { auth, db } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc, collection, onSnapshot, query, orderBy, addDoc, updateDoc, deleteDoc, where } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from './lib/firestore-utils';

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean, errorInfo: string | null }> {
    constructor(props: { children: React.ReactNode }) {
        super(props);
        this.state = { hasError: false, errorInfo: null };
    }

    static getDerivedStateFromError(error: any) {
        return { hasError: true, errorInfo: error.message };
    }

    componentDidCatch(error: any, errorInfo: any) {
        console.error("ErrorBoundary caught an error", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            let userMessage = "Something went wrong. Please try again later.";
            try {
                const parsed = JSON.parse(this.state.errorInfo || '{}');
                if (parsed.error && parsed.error.includes('permission-denied')) {
                    userMessage = "You don't have permission to perform this action or view this data.";
                }
            } catch (e) {
                // Not JSON
            }
            return (
                <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
                    <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
                        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <i className="fas fa-exclamation-triangle text-2xl"></i>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Oops!</h2>
                        <p className="text-gray-600 mb-8">{userMessage}</p>
                        <button 
                            onClick={() => window.location.reload()}
                            className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition"
                        >
                            Reload Application
                        </button>
                    </div>
                </div>
            );
        }
        return this.props.children;
    }
}

type ViewState = 
    | 'home' 
    | 'profile' 
    | 'mentors' 
    | 'mentor-profile'
    | 'all-colleges' 
    | 'all-news' 
    | 'news-post' 
    | 'login' 
    | 'admin-login'
    | 'team-login'
    | 'signup' 
    | 'compare'
    | 'job-portal'
    | 'internship-portal'
    | 'virtual-expo'
    | 'career-finder'
    | 'education-loans'
    | 'roi-calculator'
    | 'post-admission'
    | 'verify-university'
    | 'user-profile'
    | 'admin-dashboard'
    | 'mentor-dashboard'
    | 'coupons'
    | 'features'
    | 'experiments'
    | 'apps'
    | 'youtube'
    | 'search'
    | 'about-us'
    | 'blog'
    | 'contact-us'
    | 'sitemap';

const initialActivities: UserActivity[] = [
    { 
        id: 101, type: 'brochure', title: 'Amity University Brochure', date: '2025-11-20', timestamp: '10:30 AM', status: 'Downloaded', details: 'Home Page Download', 
        userName: 'Aditya Sharma', userEmail: 'aditya.sharma@example.com', userPhone: '9876543210', userCity: 'Delhi'
    },
    { 
        id: 102, type: 'application', title: 'Applied to Jain University', date: '2025-11-21', timestamp: '02:15 PM', status: 'Pending', details: 'Application Started', 
        userName: 'Priya Singh', userEmail: 'priya@example.com', userPhone: '9812345678', userCity: 'Mumbai'
    },
    { 
        id: 103, type: 'consultation', title: 'Booked video with Rohit Gupta', date: '2025-11-22', timestamp: '09:00 AM', status: 'Pending', details: '28th at 10:00 AM', 
        userName: 'Aditya Sharma', userEmail: 'aditya.sharma@example.com', userPhone: '9876543210', userCity: 'Delhi'
    },
    { 
        id: 104, type: 'job_application', title: 'Applied for Data Analyst', date: '2025-11-23', timestamp: '04:45 PM', status: 'Pending', details: 'at Accenture', 
        userName: 'Priya Singh', userEmail: 'priya@example.com', userPhone: '9812345678', userCity: 'Mumbai'
    },
];

const App: React.FC = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [view, setView] = useState<ViewState>('home');
    const [selectedNewsId, setSelectedNewsId] = useState<string | number | null>(null);
    const [selectedMentorId, setSelectedMentorId] = useState<string | number | null>(null);
    const [selectedUniversityId, setSelectedUniversityId] = useState<string | number | null>(null);

    const [universities, setUniversities] = useState<University[]>(initialUniversities);
    const [newsItems, setNewsItems] = useState<NewsItem[]>(initialNews);
    const [mentors, setMentors] = useState<Mentor[]>(initialMentors);
    
    const [seoSettings, setSeoSettings] = useState<SEOSettings[]>([
        { page: 'home', title: 'Admission Dunia - Compare Online Universities', description: 'Compare 100+ online universities with AI insights.' },
        { page: 'colleges', title: 'All Universities | Admission Dunia', description: 'Browse and filter top online colleges in India.' },
        { page: 'news', title: 'Education News | Admission Dunia', description: 'Latest updates in online education sector.' }
    ]);

    const [siteSettings, setSiteSettings] = useState<SiteSettings>({
        headerTopLinks: [
            { id: 1, label: "Coupons", url: "#", badge: "New", badgeColor: "bg-red-500" },
            { id: 2, label: "What makes us different?", url: "#" },
            { id: 3, label: "Social Experiment", url: "#" },
            { id: 4, label: "Apps", url: "#", icon: "fas fa-mobile-alt" },
            { id: 5, label: "", url: "#", icon: "fab fa-youtube", className: "text-red-600 hover:text-red-700 text-base" }
        ],
        headerMoreLinks: [
            { id: 1, label: "ROI Calculator", url: "#", icon: "fas fa-calculator" },
            { id: 2, label: "Career Finder", url: "#", icon: "fas fa-search-location" },
            { id: 3, label: "Latest Blog", url: "#", icon: "fas fa-blog" },
        ],
        footerQuickLinks: [
            { id: 1, label: "About Us", url: "#" },
            { id: 2, label: "Blog", url: "#" },
            { id: 3, label: "Contact Us", url: "#" },
            { id: 4, label: "Sitemap", url: "#" },
        ],
        footerSocialLinks: [
            { id: 1, label: "Facebook", url: "#", icon: "fab fa-facebook", className: "hover:text-blue-600" },
            { id: 2, label: "Instagram", url: "#", icon: "fab fa-instagram", className: "hover:text-pink-600" },
            { id: 3, label: "LinkedIn", url: "#", icon: "fab fa-linkedin", className: "hover:text-blue-800" },
            { id: 4, label: "YouTube", url: "#", icon: "fab fa-youtube", className: "hover:text-red-600" },
        ],
        exploreProgramColumns: [
            {
                id: 1,
                title: "Master's Degree",
                links: [
                    { id: 101, label: "Online MBA", url: "#" },
                    { id: 102, label: "Online MCA", url: "#" },
                    { id: 103, label: "Online M.Com", url: "#" },
                    { id: 104, label: "Online MA", url: "#" },
                    { id: 105, label: "Online M.Sc", url: "#" },
                ]
            },
            {
                id: 2,
                title: "Bachelor's Degree",
                links: [
                    { id: 201, label: "Online BBA", url: "#" },
                    { id: 202, label: "Online BCA", url: "#" },
                    { id: 203, label: "Online B.Com", url: "#" },
                    { id: 204, label: "Online BA", url: "#" },
                ]
            },
            {
                id: 3,
                title: "Executive & Others",
                links: [
                    { id: 301, label: "Executive MBA", url: "#" },
                    { id: 302, label: "Doctorate (Ph.D)", url: "#" },
                    { id: 303, label: "Job Guarantee", url: "#" },
                    { id: 304, label: "Study Abroad", url: "#" },
                ]
            }
        ],
        topUniversities: [
            { id: 4, label: "Amity Online", url: "#", badge: "A" },
            { id: 3, label: "Jain University", url: "#", badge: "J" },
            { id: 5, label: "Manipal Online", url: "#", badge: "M" },
            { id: 6, label: "LPU Online", url: "#", badge: "L" },
        ],
        coursesData: {
            "PG Courses": [
                { title: "Online MBA", subtitle: "80+ Specializations", icon: "fa-graduation-cap", color: "text-blue-600", bg: "bg-blue-50", count: 37 },
                { title: "1 Year MBA", subtitle: "12-24 Months", icon: "fa-briefcase", color: "text-purple-600", bg: "bg-purple-50", count: 10 },
                { title: "Distance MBA", subtitle: "Flexible Learning", icon: "fa-globe", color: "text-orange-600", bg: "bg-orange-50", count: 15 },
                { title: "Online MCA", subtitle: "IT & Software", icon: "fa-laptop-code", color: "text-indigo-600", bg: "bg-indigo-50", count: 14 },
                { title: "M.Tech", subtitle: "Engineering", icon: "fa-cogs", color: "text-red-600", bg: "bg-red-50", count: 2 },
                { title: "Online M.Sc", subtitle: "Science", icon: "fa-flask", color: "text-yellow-600", bg: "bg-yellow-50", count: 5 },
                { title: "Online MA", subtitle: "Arts & Humanities", icon: "fa-book-open", color: "text-pink-600", bg: "bg-pink-50", count: 12 },
                { title: "Online M.Com", subtitle: "Commerce", icon: "fa-chart-line", color: "text-green-600", bg: "bg-green-50", count: 8 }
            ],
            "Executive Education": [
                { title: "Executive MBA", subtitle: "For Professionals", icon: "fa-user-tie", color: "text-teal-600", bg: "bg-teal-50", count: 13 },
                { title: "Global MBA", subtitle: "International", icon: "fa-globe-americas", color: "text-blue-600", bg: "bg-blue-50", count: 4 },
                { title: "Management Prog", subtitle: "Leadership", icon: "fa-users-cog", color: "text-purple-600", bg: "bg-purple-50", count: 6 },
                { title: "Certifications", subtitle: "Short Term", icon: "fa-certificate", color: "text-orange-600", bg: "bg-orange-50", count: 20 }
            ],
            "Doctorate/Ph.D.": [
                { title: "Online DBA", subtitle: "Business Admin", icon: "fa-user-graduate", color: "text-indigo-600", bg: "bg-indigo-50", count: 5 },
                { title: "Ph.D in Mgmt", subtitle: "Research", icon: "fa-search", color: "text-red-600", bg: "bg-red-50", count: 3 },
                { title: "Int. Doctorate", subtitle: "Global", icon: "fa-passport", color: "text-green-600", bg: "bg-green-50", count: 2 }
            ],
            "UG Courses": [
                { title: "Online BBA", subtitle: "Management", icon: "fa-briefcase", color: "text-blue-600", bg: "bg-blue-50", count: 25 },
                { title: "Online BCA", subtitle: "Computer App", icon: "fa-desktop", color: "text-purple-600", bg: "bg-purple-50", count: 18 },
                { title: "Online B.Com", subtitle: "Commerce", icon: "fa-calculator", color: "text-orange-600", bg: "bg-orange-50", count: 12 },
                { title: "Online BA", subtitle: "Arts", icon: "fa-palette", color: "text-pink-600", bg: "bg-pink-50", count: 20 }
            ],
            "Job Guarantee": [
                { title: "Full Stack Dev", subtitle: "100% Placement", icon: "fa-code", color: "text-gray-800", bg: "bg-gray-100", count: 5 },
                { title: "Data Science", subtitle: "High Salary", icon: "fa-database", color: "text-blue-600", bg: "bg-blue-50", count: 4 },
                { title: "Digital Mktg", subtitle: "Trending", icon: "fa-bullhorn", color: "text-red-600", bg: "bg-red-50", count: 6 }
            ],
            "Study Abroad": [
                { title: "MS Abroad", subtitle: "USA, UK, Canada", icon: "fa-plane", color: "text-blue-600", bg: "bg-blue-50", count: 50 },
                { title: "Global MBA", subtitle: "Top Ranked", icon: "fa-globe", color: "text-green-600", bg: "bg-green-50", count: 30 }
            ]
        },
        partners: [
            { name: "Amity" }, { name: "Jain" }, { name: "Manipal" }, { name: "Chandigarh" }, { name: "NMIMS" }, { name: "LPU" }
        ],
        sliderItems: [
            { id: 1, title: "BRANDS of TOMORROW", subtitle: "Watch on JioHotstar", buttonText: "Watch Now", bgGradient: "from-gray-900 via-orange-900 to-gray-800", icon: "fa-play-circle" },
            { id: 2, title: "Secure Your Future with 100% Placement Support", badge: "JOB GUARANTEE", bgGradient: "from-green-800 to-emerald-600" },
            { id: 3, title: "Confused? Compare in 2 Mins!", buttonText: "Start AI Comparison", bgGradient: "from-orange-600 to-amber-500", icon: "fa-bolt" },
            { id: 4, title: "Talk to Experts, Not Salespeople", buttonText: "Book Free Call", bgGradient: "from-purple-900 via-indigo-800 to-blue-900", icon: "fa-user-tie" },
            { id: 5, title: "₹20 CRORE Admission Dunia Subsidy Announced", subtitle: "Check Eligibility", buttonText: "Check Now", bgGradient: "from-red-700 to-rose-600" }
        ],
        hero: {
            title: "SIMPLIFYING <br /> LEARNERS' <br /> DECISIONS",
            subtitle: "Explore Your Options. Compare 100+ Online Universities on 30+ Factors with AI-powered insights.",
            badgeText: "The Story Behind",
            buttonText: "Compare Now",
            buttonLink: "#",
            secondaryButtonText: "Watch Now On JioHotstar",
            secondaryButtonLink: "#",
            bannerImage: "https://www.transparenttextures.com/patterns/cubes.png",
            stats: [
                { icon: 'fa-smile', value: '1 Lakh+', label: 'Trusted by Students', color: 'yellow' },
                { icon: 'fa-user-graduate', value: '500+', label: 'Expert Mentors', color: 'orange' },
                { icon: 'fa-google', value: '4.8/5', label: 'Rating', color: 'green', isBrand: true }
            ],
            brands: [
                { name: "Admission Dunia", logo: "" },
                { name: "Brands of Tomorrow", logo: "" }
            ]
        },
        contactPhone: "1800-420-5757",
        contactNumbers: [
            { id: '1', label: 'Support', number: '1800-420-5757' }
        ],
        bottomNavLinks: [
            { id: 1, label: 'Home', icon: 'fa-home', url: 'home' },
            { id: 2, label: 'Search', icon: 'fa-search', url: 'all-colleges' },
            { id: 3, label: 'Call Us', icon: 'fa-phone-alt', url: 'call', badge: 'FREE', badgeColor: 'bg-green-500' },
            { id: 4, label: 'Compare', icon: 'fa-bolt', url: 'compare' },
            { id: 5, label: 'Profile', icon: 'fa-user', url: 'user-profile' },
        ]
    });

    const [usersList, setUsersList] = useState<User[]>([
        { id: 1, name: 'Aditya Sharma', email: 'aditya.sharma@example.com', phone: '9876543210', avatar: 'https://randomuser.me/api/portraits/men/41.jpg', joinedDate: '2024-10-15', city: 'Delhi', role: 'student', password: 'password123' },
        { id: 2, name: 'Priya Singh', email: 'priya@example.com', phone: '9812345678', avatar: 'https://randomuser.me/api/portraits/women/42.jpg', joinedDate: '2024-11-01', city: 'Mumbai', role: 'university_manager', password: 'admin123' },
        { id: 3, name: 'Raj Patel', email: 'raj.patel@admissiondunia.com', phone: '9822233311', avatar: 'https://randomuser.me/api/portraits/men/22.jpg', joinedDate: '2023-01-20', city: 'Noida', role: 'news_author', password: 'admin123' },
        { id: 4, name: 'Sneha Gupta', email: 'sneha.gupta@admissiondunia.com', phone: '9811100022', avatar: 'https://randomuser.me/api/portraits/women/33.jpg', joinedDate: '2023-05-10', city: 'Bangalore', role: 'data_analyst', password: 'admin123' },
        { id: 5, name: 'Admin User', email: 'admin@admissiondunia.com', phone: '0000000000', avatar: 'https://ui-avatars.com/api/?name=Admin&background=0D8ABC&color=fff', joinedDate: '2022-01-01', city: 'HQ', role: 'admin', password: 'admin123' },
    ]);

    const [user, setUser] = useState<User | null>(null);
    const [isAuthLoading, setIsAuthLoading] = useState(true);
    const [activityHistory, setActivityHistory] = useState<UserActivity[]>([]);
    const [allActivities, setAllActivities] = useState<UserActivity[]>(initialActivities);

    const [coupons, setCoupons] = useState<Coupon[]>([
        { id: 1, code: 'WELCOME50', description: '50% off on first application', discount: '50%', expiryDate: '2025-12-31', status: 'active' },
    ]);
    const [features, setFeatures] = useState<FeatureItem[]>([
        { id: 1, title: 'Expert Guidance', description: 'Get advice from industry experts', icon: 'fas fa-user-tie', color: 'text-blue-500' },
    ]);
    const [socialExperiments, setSocialExperiments] = useState<SocialExperimentItem[]>([
        { id: 1, title: 'Campus Life Reality', videoUrl: 'https://youtube.com/watch?v=123', thumbnail: 'https://picsum.photos/seed/exp1/400/225', views: '1.2M', date: '2024-01-15' },
    ]);
    const [apps, setApps] = useState<AppItem[]>([
        { id: 1, name: 'Admission Dunia Mobile', description: 'Your college search on the go', logo: 'https://picsum.photos/seed/app1/100/100', downloadUrl: '#', rating: '4.8' },
    ]);
    const [youtubeLinks, setYoutubeLinks] = useState<YoutubeLinkItem[]>([
        { id: 1, title: 'How to choose a college?', url: 'https://youtube.com/watch?v=abc', thumbnail: 'https://picsum.photos/seed/yt1/400/225' },
    ]);
    const [newItems, setNewItems] = useState<NewItem[]>([
        { id: 1, title: 'New Admission Open for 2024', link: '#', date: '2024-03-01', badge: 'NEW' },
    ]);

    const [staticPages, setStaticPages] = useState<StaticPage[]>([
        { id: 1, slug: 'about-us', title: 'About Us', content: '<h1>About Admission Dunia</h1><p>Admission Dunia is India\'s first online platform that brings you all the online universities at a single platform.</p>', lastUpdated: '2024-03-01', status: 'published' },
        { id: 2, slug: 'blog', title: 'Blog', content: '<h1>Education Blog</h1><p>Stay updated with the latest trends in online education.</p>', lastUpdated: '2024-03-01', status: 'published' },
        { id: 3, slug: 'contact-us', title: 'Contact Us', content: '<h1>Contact Us</h1><p>We are here to help you with your college search. Reach out to us at care@admissiondunia.com</p>', lastUpdated: '2024-03-01', status: 'published' },
        { id: 4, slug: 'sitemap', title: 'Sitemap', content: '<h1>Sitemap</h1><p>Explore all the pages on Admission Dunia.</p>', lastUpdated: '2024-03-01', status: 'published' },
    ]);

    const [reviews, setReviews] = useState<Review[]>(initialReviews);
    const [applications, setApplications] = useState<CollegeApplication[]>([]);

    const handleAddReview = async (review: Omit<Review, 'id' | 'date' | 'status'>) => {
        const newReview: Omit<Review, 'id'> = {
            ...review,
            date: new Date().toISOString().split('T')[0],
            status: 'pending'
        };
        try {
            await addDoc(collection(db, 'reviews'), newReview);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, 'reviews');
        }
    };

    const handleApproveReview = async (id: string | number) => {
        try {
            await updateDoc(doc(db, 'reviews', id.toString()), { status: 'approved' });
        } catch (error) {
            handleFirestoreError(error, OperationType.UPDATE, `reviews/${id}`);
        }
    };

    const handleDeleteReview = async (id: string | number) => {
        try {
            await deleteDoc(doc(db, 'reviews', id.toString()));
        } catch (error) {
            handleFirestoreError(error, OperationType.DELETE, `reviews/${id}`);
        }
    };

    const handleMarkSpamReview = async (id: string | number) => {
        try {
            await updateDoc(doc(db, 'reviews', id.toString()), { status: 'spam' });
        } catch (error) {
            handleFirestoreError(error, OperationType.UPDATE, `reviews/${id}`);
        }
    };

    const handleEditReview = async (updatedReview: Review) => {
        try {
            await setDoc(doc(db, 'reviews', updatedReview.id.toString()), updatedReview);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, `reviews/${updatedReview.id}`);
        }
    };

    const handleAddApplication = async (app: Omit<CollegeApplication, 'id' | 'date' | 'timestamp' | 'status'>) => {
        const newApp: Omit<CollegeApplication, 'id'> = {
            ...app,
            date: new Date().toISOString().split('T')[0],
            timestamp: new Date().toLocaleTimeString(),
            status: 'Pending'
        };
        try {
            await addDoc(collection(db, 'applications'), newApp);
            executeAction('application', `Applied to ${app.collegeName}`, `Course: ${app.course}`);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, 'applications');
        }
    };

    const handleUpdateApplicationStatus = async (id: string | number, status: CollegeApplication['status']) => {
        try {
            await updateDoc(doc(db, 'applications', id.toString()), { status });
            
            // The activity status will be updated automatically if we sync activities correctly
            // or we can manually update the corresponding activity doc if needed.
        } catch (error) {
            handleFirestoreError(error, OperationType.UPDATE, `applications/${id}`);
        }
    };

    const handleEditApplication = async (updatedApp: CollegeApplication) => {
        try {
            await setDoc(doc(db, 'applications', updatedApp.id.toString()), updatedApp);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, `applications/${updatedApp.id}`);
        }
    };

    const [notifications, setNotifications] = useState<AppNotification[]>([
        { 
            id: 1, 
            title: 'Welcome to Admission Dunia!', 
            message: 'Explore 100+ online universities with AI-powered insights.', 
            type: 'info', 
            scheduledTime: new Date().toISOString(), 
            isSent: true 
        }
    ]);

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, 'coupons'), (snapshot) => {
            const items = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as any));
            setCoupons(items);
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'coupons'));
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, 'features'), (snapshot) => {
            const items = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as any));
            setFeatures(items);
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'features'));
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, 'socialExperiments'), (snapshot) => {
            const items = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as any));
            setSocialExperiments(items);
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'socialExperiments'));
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, 'apps'), (snapshot) => {
            const items = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as any));
            setApps(items);
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'apps'));
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, 'youtubeLinks'), (snapshot) => {
            const items = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as any));
            setYoutubeLinks(items);
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'youtubeLinks'));
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, 'newItems'), (snapshot) => {
            const items = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as any));
            setNewItems(items);
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'newItems'));
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, 'staticPages'), (snapshot) => {
            const items = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as any));
            setStaticPages(items);
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'staticPages'));
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, 'notifications'), (snapshot) => {
            const items = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as any));
            setNotifications(items);
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'notifications'));
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, 'seo'), (snapshot) => {
            const items = snapshot.docs.map(doc => doc.data() as SEOSettings);
            if (items.length > 0) setSeoSettings(items);
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'seo'));
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        const unsubscribe = onSnapshot(doc(db, 'settings', 'site'), (snapshot) => {
            if (snapshot.exists()) {
                setSiteSettings(snapshot.data() as SiteSettings);
            }
        }, (error) => handleFirestoreError(error, OperationType.GET, 'settings/site'));
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        if (!user || (user.role !== 'admin' && user.role !== 'university_manager')) {
            setUsersList([]);
            return;
        }
        const unsubscribe = onSnapshot(collection(db, 'users'), (snapshot) => {
            const items = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as any));
            setUsersList(items);
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'users'));
        return () => unsubscribe();
    }, [user]);

    useEffect(() => {
        if ("Notification" in window && Notification.permission === "default") {
            Notification.requestPermission();
        }
    }, []);

    const [pendingAction, setPendingAction] = useState<{type: UserActivity['type'], title: string, details?: string} | null>(null);
    const [viewBeforeAuth, setViewBeforeAuth] = useState<ViewState | null>(null);
    const [pendingApply, setPendingApply] = useState(false);
    const [bookingSuccess, setBookingSuccess] = useState(false);
    const [lastBookingDetails, setLastBookingDetails] = useState<any>(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                try {
                    const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
                    if (userDoc.exists()) {
                        setUser({ ...userDoc.data(), id: firebaseUser.uid } as User);
                    } else {
                        // Create basic user profile if it doesn't exist
                        const newUser: User = {
                            name: firebaseUser.displayName || 'User',
                            email: firebaseUser.email || '',
                            avatar: firebaseUser.photoURL || `https://ui-avatars.com/api/?name=${firebaseUser.displayName || 'User'}&background=random`,
                            phone: firebaseUser.phoneNumber || '',
                            role: 'student',
                            joinedDate: new Date().toISOString().split('T')[0]
                        };
                        await setDoc(doc(db, 'users', firebaseUser.uid), newUser);
                        setUser({ ...newUser, id: firebaseUser.uid });
                    }
                } catch (error) {
                    handleFirestoreError(error, OperationType.GET, `users/${firebaseUser.uid}`);
                }
            } else {
                setUser(null);
            }
            setIsAuthLoading(false);
        });

        return () => unsubscribe();
    }, []);

    useEffect(() => {
        if (!user) {
            setActivityHistory([]);
            return;
        }

        // For non-admins, we must filter by userId at the server level to satisfy security rules
        let q = query(collection(db, 'activities'), orderBy('timestamp', 'desc'));
        if (user.role !== 'admin') {
            q = query(collection(db, 'activities'), where('userId', '==', user.id), orderBy('timestamp', 'desc'));
        }

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const activities = snapshot.docs
                .map(doc => ({ ...doc.data(), id: doc.id } as any));
            setActivityHistory(activities);
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'activities'));

        return () => unsubscribe();
    }, [user]);

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, 'universities'), (snapshot) => {
            if (!snapshot.empty) {
                const unis = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as any));
                setUniversities(unis);
            }
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'universities'));
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, 'news'), (snapshot) => {
            if (!snapshot.empty) {
                const news = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as any));
                setNewsItems(news);
            }
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'news'));
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, 'mentors'), (snapshot) => {
            if (!snapshot.empty) {
                const mtrs = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as any));
                setMentors(mtrs);
            }
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'mentors'));
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, 'reviews'), (snapshot) => {
            const revs = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as any));
            setReviews(revs);
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'reviews'));
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        if (!user || (user.role !== 'admin' && user.role !== 'university_manager')) {
            setApplications([]);
            return;
        }
        const unsubscribe = onSnapshot(collection(db, 'applications'), (snapshot) => {
            const apps = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as any));
            setApplications(apps);
        }, (error) => handleFirestoreError(error, OperationType.LIST, 'applications'));
        return () => unsubscribe();
    }, [user]);

    useEffect(() => {
        let currentSEO: SEOSettings | undefined;
        if (view === 'profile' && selectedUniversityId) {
            currentSEO = seoSettings.find(s => s.page === `college-${selectedUniversityId}`);
            if (!currentSEO) {
                const uni = universities.find(u => u.id.toString() === selectedUniversityId?.toString());
                if (uni) {
                    currentSEO = {
                        page: `college-${uni.id}`,
                        title: `${uni.name} - Admission, Fees, Courses 2025`,
                        description: `Get detailed information about ${uni.name}. Check fees, placement, courses, and reviews.`
                    };
                }
            }
        } else {
             currentSEO = seoSettings.find(s => {
                if (view === 'home') return s.page === 'home';
                if (view === 'all-colleges') return s.page === 'colleges';
                if (view === 'all-news') return s.page === 'news';
                return false;
            }) || seoSettings.find(s => s.page === 'home');
        }
        if (currentSEO) {
            document.title = currentSEO.title;
        }
    }, [view, seoSettings, selectedUniversityId, universities]);

    const handleAction = (type: UserActivity['type'], title: string, details?: string) => {
        if (!user) {
            setPendingAction({ type, title, details });
            setViewBeforeAuth(view); 
            setView('login');
            return;
        }
        executeAction(type, title, details);
    };

    const handleApplyNow = (universityId: number) => {
        setSelectedUniversityId(universityId);
        if (!user) {
            setPendingApply(true);
            setViewBeforeAuth('profile');
            setView('login');
        } else {
            setView('profile');
            setPendingApply(true);
        }
    };

    const handleBrochureDownload = (universityId: number) => {
        const uni = universities.find(u => u.id.toString() === universityId.toString());
        if (!uni) return;

        if (!user) {
            setPendingAction({
                type: 'brochure',
                title: `Downloaded ${uni.shortName} Brochure`,
                details: JSON.stringify({ universityId: uni.id, universityName: uni.name, brochureUrl: uni.brochureUrl })
            });
            setViewBeforeAuth('profile');
            setView('login');
        } else {
            executeBrochureDownload(uni);
        }
    };

    const executeBrochureDownload = (uni: University) => {
        executeAction('brochure', `Downloaded ${uni.shortName} Brochure`, 'PDF Downloaded');
        
        if (uni.brochureUrl && uni.brochureUrl.startsWith('http')) {
            window.open(uni.brochureUrl, '_blank');
        } else if (uni.brochureUrl && uni.brochureUrl.startsWith('data:application/pdf')) {
            const link = document.createElement('a');
            link.href = uni.brochureUrl;
            link.download = `${uni.shortName}_Brochure.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } else {
            const doc = new jsPDF();
            doc.setFontSize(22);
            doc.text(`${uni.name} Brochure`, 20, 30);
            doc.setFontSize(12);
            doc.text(`Location: ${uni.location}`, 20, 50);
            doc.text(`Accreditation: ${uni.accreditation}`, 20, 60);
            doc.text(`Course: ${uni.course}`, 20, 70);
            doc.text(`Fees: ${uni.fees}`, 20, 80);
            doc.text(`Rating: ${uni.rating}`, 20, 90);
            doc.save(`${uni.shortName}_Brochure.pdf`);
        }
        
        alert(`Thanks for downloading ${uni.name} brochure!`);
    };

    const executeAction = async (type: UserActivity['type'], title: string, details?: string, currentUser?: User | null) => {
        const activeUser = currentUser || user;
        const now = new Date();
        const newActivity: Omit<UserActivity, 'id'> = {
            userId: activeUser?.id as any,
            type,
            title,
            date: now.toLocaleDateString(),
            timestamp: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            status: type === 'brochure' ? 'Downloaded' : 'Pending',
            details,
            userName: activeUser?.name || 'Guest',
            userEmail: activeUser?.email || 'N/A',
            userPhone: activeUser?.phone || 'N/A',
            userCity: activeUser?.city || 'N/A'
        };
        
        try {
            await addDoc(collection(db, 'activities'), newActivity);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, 'activities');
        }

        if (type === 'consultation' && details) {
            try {
                setLastBookingDetails(JSON.parse(details));
                setBookingSuccess(true);
            } catch (e) {
                setBookingSuccess(true);
            }
        }

        if (type === 'brochure' && details && details.startsWith('{')) {
            try {
                const data = JSON.parse(details);
                if (data.university1 && data.university2 && data.comparisonPoints) {
                    const doc = new jsPDF();
                    
                    // Header
                    doc.setFillColor(255, 107, 0); // Orange
                    doc.rect(0, 0, 210, 40, 'F');
                    doc.setTextColor(255, 255, 255);
                    doc.setFontSize(24);
                    doc.setFont('helvetica', 'bold');
                    doc.text('Admission Dunia', 105, 20, { align: 'center' });
                    doc.setFontSize(14);
                    doc.text('AI-Powered University Comparison', 105, 30, { align: 'center' });

                    // Universities
                    doc.setTextColor(0, 0, 0);
                    doc.setFontSize(18);
                    doc.text(`${data.university1} vs ${data.university2}`, 105, 55, { align: 'center' });

                    // Table
                    const tableData = data.comparisonPoints.map((p: any) => [
                        p.parameter,
                        p.val1,
                        p.val2
                    ]);

                    autoTable(doc, {
                        startY: 65,
                        head: [['Factor', data.university1, data.university2]],
                        body: tableData,
                        theme: 'striped',
                        headStyles: { fillColor: [30, 41, 59] }, // Slate-900
                        styles: { fontSize: 10, cellPadding: 5 },
                        columnStyles: {
                            0: { fontStyle: 'bold', cellWidth: 40 },
                            1: { cellWidth: 75 },
                            2: { cellWidth: 75 }
                        }
                    });

                    // Conclusion
                    const finalY = (doc as any).lastAutoTable.finalY || 150;
                    doc.setFontSize(14);
                    doc.setFont('helvetica', 'bold');
                    doc.text('Expert Verdict:', 14, finalY + 15);
                    doc.setFontSize(11);
                    doc.setFont('helvetica', 'normal');
                    const splitConclusion = doc.splitTextToSize(data.conclusion, 180);
                    doc.text(splitConclusion, 14, finalY + 25);

                    // Footer
                    doc.setFontSize(10);
                    doc.setTextColor(150, 150, 150);
                    doc.text('Generated by Admission Dunia AI Engine', 105, 285, { align: 'center' });

                    doc.save(`Comparison_${data.university1}_vs_${data.university2}.pdf`);
                    alert('Your comparison PDF has been generated and downloaded!');
                    return;
                }
            } catch (e) {
                console.error("PDF generation failed", e);
            }
        }
        
        alert(type === 'brochure' ? 'Brochure downloaded!' : 'Action confirmed!');
    };

    const completeAuth = (userData: User) => {
        setUser(userData);
        
        // Sync activity history for existing users
        const userHistory = allActivities.filter(act => 
            (act.userId && act.userId === userData.id) || 
            (act.userEmail && userData.email && act.userEmail.toLowerCase() === userData.email.toLowerCase())
        );
        setActivityHistory(userHistory);
        
        // Sync user list with the authenticated user's data to ensure valid email/phone/name are stored
        setUsersList(prev => {
            const index = prev.findIndex(u => u.email && userData.email && u.email.toLowerCase() === userData.email.toLowerCase());
            if (index > -1) {
                const updatedList = [...prev];
                // Preserve ID and role, update other info
                updatedList[index] = { ...updatedList[index], ...userData };
                return updatedList;
            }
            // Add as new if doesn't exist
            return [...prev, { ...userData, id: userData.id || Date.now(), joinedDate: userData.joinedDate || new Date().toISOString().split('T')[0] }];
        });

        if (pendingAction) {
            if (pendingAction.type === 'brochure' && pendingAction.details) {
                try {
                    const data = JSON.parse(pendingAction.details);
                    const uni = universities.find(u => u.id.toString() === data.universityId.toString());
                    if (uni) {
                        executeBrochureDownload(uni);
                    }
                } catch (e) {
                    executeAction(pendingAction.type, pendingAction.title, pendingAction.details, userData);
                }
            } else {
                executeAction(pendingAction.type, pendingAction.title, pendingAction.details, userData);
            }
            setPendingAction(null);
        }
        if (userData.role === 'mentor') {
            setView('mentor-dashboard');
        } else if (viewBeforeAuth) {
            setView(viewBeforeAuth);
            setViewBeforeAuth(null);
        } else {
            setView('home');
        }
    };

    const handleLoginSuccess = (userData: User) => {
        completeAuth(userData);
    };

    const handleAdminLoginSuccess = (adminUser: User) => {
        setUser(adminUser);
        setView('admin-dashboard');
    };

    const handleTeamLoginSuccess = (teamUser: User) => {
        setUser(teamUser);
        if (teamUser.role === 'mentor') {
            setView('mentor-dashboard');
        } else {
            setView('admin-dashboard');
        }
    };

    const handleSignupSuccess = (userData: User) => {
         completeAuth(userData);
    };

    const handleLogout = async () => {
        try {
            await signOut(auth);
            setUser(null);
            setView('home');
            setActivityHistory([]);
        } catch (error) {
            console.error("Logout failed", error);
        }
    };

    // Admin Handlers
    const handleUpdateActivity = (updatedActivity: UserActivity) => {
        setAllActivities(prev => prev.map(a => a.id.toString() === updatedActivity.id.toString() ? updatedActivity : a));
        setActivityHistory(prev => prev.map(a => a.id.toString() === updatedActivity.id.toString() ? updatedActivity : a));
    };

    const handleAddUniversity = async (newUni: University) => {
        try {
            await addDoc(collection(db, 'universities'), newUni);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, 'universities');
        }
    };
    const handleEditUniversity = async (updatedUni: University) => {
        try {
            await setDoc(doc(db, 'universities', updatedUni.id.toString()), updatedUni);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, `universities/${updatedUni.id}`);
        }
    };
    const handleDeleteUniversity = async (id: string | number) => {
        try {
            await deleteDoc(doc(db, 'universities', id.toString()));
        } catch (error) {
            handleFirestoreError(error, OperationType.DELETE, `universities/${id}`);
        }
    };
    const handleAddNews = async (newNews: NewsItem) => {
        try {
            await addDoc(collection(db, 'news'), newNews);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, 'news');
        }
    };
    const handleEditNews = async (updatedNews: NewsItem) => {
        try {
            await setDoc(doc(db, 'news', updatedNews.id.toString()), updatedNews);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, `news/${updatedNews.id}`);
        }
    };
    const handleDeleteNews = async (id: string | number) => {
        try {
            await deleteDoc(doc(db, 'news', id.toString()));
        } catch (error) {
            handleFirestoreError(error, OperationType.DELETE, `news/${id}`);
        }
    };
    const handleAddMentor = async (newMentor: Mentor) => {
        try {
            await addDoc(collection(db, 'mentors'), newMentor);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, 'mentors');
        }
    };
    const handleEditMentor = async (updatedMentor: Mentor) => {
        try {
            await setDoc(doc(db, 'mentors', updatedMentor.id.toString()), updatedMentor);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, `mentors/${updatedMentor.id}`);
        }
    };
    const handleDeleteMentor = async (id: string | number) => {
        try {
            await deleteDoc(doc(db, 'mentors', id.toString()));
        } catch (error) {
            handleFirestoreError(error, OperationType.DELETE, `mentors/${id}`);
        }
    };
    const handleUpdateSEO = async (newSeo: SEOSettings) => {
        try {
            await setDoc(doc(db, 'seo', newSeo.page), newSeo);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, `seo/${newSeo.page}`);
        }
    };
    const handleUpdateSettings = async (newSettings: SiteSettings) => {
        try {
            await setDoc(doc(db, 'settings', 'site'), newSettings);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, 'settings/site');
        }
    };
    const handleAddUser = async (newUser: User) => {
        try {
            await addDoc(collection(db, 'users'), { ...newUser, joinedDate: new Date().toISOString().split('T')[0] });
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, 'users');
        }
    };
    const handleDeleteUser = async (userId: string | number) => {
        try {
            await deleteDoc(doc(db, 'users', userId.toString()));
        } catch (error) {
            handleFirestoreError(error, OperationType.DELETE, `users/${userId}`);
        }
    };
    const handleUpdateUser = async (updatedUser: User) => {
        try {
            await setDoc(doc(db, 'users', updatedUser.id!.toString()), updatedUser);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, `users/${updatedUser.id}`);
        }
    };

    const handleResetPassword = (email: string, newPassword: string) => {
        setUsersList(prev => prev.map(u => u.email === email ? { ...u, password: newPassword } : u));
    };

    const handleAddCoupon = async (item: Coupon) => {
        try {
            await addDoc(collection(db, 'coupons'), item);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, 'coupons');
        }
    };
    const handleEditCoupon = async (item: Coupon) => {
        try {
            await setDoc(doc(db, 'coupons', item.id.toString()), item);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, `coupons/${item.id}`);
        }
    };
    const handleDeleteCoupon = async (id: string | number) => {
        try {
            await deleteDoc(doc(db, 'coupons', id.toString()));
        } catch (error) {
            handleFirestoreError(error, OperationType.DELETE, `coupons/${id}`);
        }
    };
    const handleAddFeature = async (item: FeatureItem) => {
        try {
            await addDoc(collection(db, 'features'), item);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, 'features');
        }
    };
    const handleEditFeature = async (item: FeatureItem) => {
        try {
            await setDoc(doc(db, 'features', item.id.toString()), item);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, `features/${item.id}`);
        }
    };
    const handleDeleteFeature = async (id: string | number) => {
        try {
            await deleteDoc(doc(db, 'features', id.toString()));
        } catch (error) {
            handleFirestoreError(error, OperationType.DELETE, `features/${id}`);
        }
    };

    const handleAddSocialExperiment = async (item: SocialExperimentItem) => {
        try {
            await addDoc(collection(db, 'socialExperiments'), item);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, 'socialExperiments');
        }
    };
    const handleEditSocialExperiment = async (item: SocialExperimentItem) => {
        try {
            await setDoc(doc(db, 'socialExperiments', item.id.toString()), item);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, `socialExperiments/${item.id}`);
        }
    };
    const handleDeleteSocialExperiment = async (id: string | number) => {
        try {
            await deleteDoc(doc(db, 'socialExperiments', id.toString()));
        } catch (error) {
            handleFirestoreError(error, OperationType.DELETE, `socialExperiments/${id}`);
        }
    };

    const handleAddApp = async (item: AppItem) => {
        try {
            await addDoc(collection(db, 'apps'), item);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, 'apps');
        }
    };
    const handleEditApp = async (item: AppItem) => {
        try {
            await setDoc(doc(db, 'apps', item.id.toString()), item);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, `apps/${item.id}`);
        }
    };
    const handleDeleteApp = async (id: string | number) => {
        try {
            await deleteDoc(doc(db, 'apps', id.toString()));
        } catch (error) {
            handleFirestoreError(error, OperationType.DELETE, `apps/${id}`);
        }
    };

    const handleAddYoutubeLink = async (item: YoutubeLinkItem) => {
        try {
            await addDoc(collection(db, 'youtubeLinks'), item);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, 'youtubeLinks');
        }
    };
    const handleEditYoutubeLink = async (item: YoutubeLinkItem) => {
        try {
            await setDoc(doc(db, 'youtubeLinks', item.id.toString()), item);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, `youtubeLinks/${item.id}`);
        }
    };
    const handleDeleteYoutubeLink = async (id: string | number) => {
        try {
            await deleteDoc(doc(db, 'youtubeLinks', id.toString()));
        } catch (error) {
            handleFirestoreError(error, OperationType.DELETE, `youtubeLinks/${id}`);
        }
    };

    const handleAddNewItem = async (item: NewItem) => {
        try {
            await addDoc(collection(db, 'newItems'), item);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, 'newItems');
        }
    };
    const handleEditNewItem = async (item: NewItem) => {
        try {
            await setDoc(doc(db, 'newItems', item.id.toString()), item);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, `newItems/${item.id}`);
        }
    };
    const handleDeleteNewItem = async (id: string | number) => {
        try {
            await deleteDoc(doc(db, 'newItems', id.toString()));
        } catch (error) {
            handleFirestoreError(error, OperationType.DELETE, `newItems/${id}`);
        }
    };

    const handleAddStaticPage = async (item: StaticPage) => {
        try {
            await addDoc(collection(db, 'staticPages'), item);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, 'staticPages');
        }
    };
    const handleEditStaticPage = async (item: StaticPage) => {
        try {
            await setDoc(doc(db, 'staticPages', item.id.toString()), item);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, `staticPages/${item.id}`);
        }
    };
    const handleDeleteStaticPage = async (id: string | number) => {
        try {
            await deleteDoc(doc(db, 'staticPages', id.toString()));
        } catch (error) {
            handleFirestoreError(error, OperationType.DELETE, `staticPages/${id}`);
        }
    };

    const handleAddNotification = async (item: AppNotification) => {
        try {
            await addDoc(collection(db, 'notifications'), item);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, 'notifications');
        }
    };
    const handleEditNotification = async (item: AppNotification) => {
        try {
            await setDoc(doc(db, 'notifications', item.id.toString()), item);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, `notifications/${item.id}`);
        }
    };
    const handleDeleteNotification = async (id: string | number) => {
        try {
            await deleteDoc(doc(db, 'notifications', id.toString()));
        } catch (error) {
            handleFirestoreError(error, OperationType.DELETE, `notifications/${id}`);
        }
    };

    const handleProfileClick = () => {
        if (user && user.role && user.role !== 'student') setView('admin-dashboard');
        else setView('user-profile');
    };

    return (
        <ErrorBoundary>
            <div className="bg-white min-h-screen">
            {view !== 'login' && view !== 'admin-login' && view !== 'team-login' && view !== 'signup' && view !== 'admin-dashboard' && view !== 'mentor-dashboard' && (
                <>
                    <MobileMenu 
                        isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} 
                        onCompareClick={() => setView('compare')} onLoginClick={() => setView('login')}
                        onNavigate={(v) => setView(v)}
                        onUniversityClick={(id) => { setSelectedUniversityId(id); setView('profile'); }}
                        settings={siteSettings}
                    />
                    <Header 
                        toggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
                        onCompareClick={() => setView('compare')} onLoginClick={() => setView('login')}
                        user={user} onProfileClick={handleProfileClick} onLogout={handleLogout} settings={siteSettings}
                        onNavigate={(v) => setView(v)}
                        onUniversityClick={(id) => { setSelectedUniversityId(id); setView('profile'); }}
                        notifications={notifications}
                    />
                </>
            )}

            {view === 'home' ? (
                <>
                    <Hero onCompareClick={() => setView('compare')} settings={siteSettings.hero} />
                    <CourseSection settings={siteSettings} />
                    <FeaturesSection onFeatureClick={(id) => setView(id as ViewState)} />
                    <UniversitySection 
                        universities={universities} onCompareClick={() => setView('compare')} 
                        onUniversityClick={(id) => { setSelectedUniversityId(id); setView('profile'); }}
                        onViewAll={() => setView('all-colleges')} onAction={handleAction}
                    />
                    <SliderSection onCompareClick={() => setView('compare')} settings={siteSettings} />
                    <DynamicSections 
                        coupons={coupons} features={features} socialExperiments={socialExperiments} 
                        apps={apps} youtubeLinks={youtubeLinks} newItems={newItems} 
                    />
                    <MentorsSection mentors={mentors} onViewAll={() => setView('mentors')} onMentorClick={(id) => { setSelectedMentorId(id); setView('mentor-profile'); }} />
                    <PartnersSection onUniversityClick={() => setView('all-colleges')} settings={siteSettings} />
                    <NewsSection newsItems={newsItems} onViewAll={() => setView('all-news')} onNewsClick={(id) => { setSelectedNewsId(id); setView('news-post'); }} />
                </>
            ) : view === 'profile' && selectedUniversityId ? (
                <CollegeProfile 
                    university={universities.find(u => u.id.toString() === selectedUniversityId?.toString()) || universities[0]}
                    onBack={() => setView('home')} onAction={handleAction}
                    reviews={reviews.filter(r => r.collegeId === selectedUniversityId && r.status === 'approved')}
                    onAddReview={handleAddReview}
                    user={user}
                    onApplyNow={handleAddApplication}
                    onBrochureDownload={handleBrochureDownload}
                    universities={universities}
                    autoOpenApplyForm={pendingApply}
                    onApplyFormOpened={() => setPendingApply(false)}
                    onLoginClick={() => {
                        setPendingApply(true);
                        setViewBeforeAuth('profile');
                        setView('login');
                    }}
                />
            ) : view === 'mentors' ? (
                <MentorsPage mentors={mentors} onBack={() => setView('home')} onMentorClick={(id) => { setSelectedMentorId(id); setView('mentor-profile'); }} />
            ) : view === 'mentor-profile' && selectedMentorId ? (
                <MentorProfilePage 
                    mentorId={selectedMentorId} 
                    mentors={mentors} 
                    onBack={() => setView('mentors')} 
                    onAction={handleAction} 
                    bookingSuccess={bookingSuccess}
                    onResetBookingSuccess={() => { setBookingSuccess(false); setLastBookingDetails(null); }}
                    lastBookingDetails={lastBookingDetails}
                    hasActiveBooking={activityHistory.some(a => a.type === 'consultation' && (a.status === 'Pending' || a.status === 'Approved'))}
                    reviews={reviews.filter(r => r.mentorId === selectedMentorId && r.status === 'approved')}
                    onAddReview={handleAddReview}
                    user={user}
                />
            ) : view === 'all-colleges' ? (
                <AllCollegesPage 
                    universities={universities} 
                    onBack={() => setView('home')} 
                    onCollegeClick={(id) => { setSelectedUniversityId(id); setView('profile'); }} 
                    onAction={handleAction} 
                    onApplyNow={handleApplyNow} 
                    onBrochureDownload={handleBrochureDownload}
                />
            ) : view === 'all-news' ? (
                <AllNewsPage newsItems={newsItems} onBack={() => setView('home')} onNewsClick={(id) => { setSelectedNewsId(id); setView('news-post'); }} />
            ) : view === 'news-post' && selectedNewsId ? (
                <NewsPostPage newsId={selectedNewsId} newsItems={newsItems} onBack={() => setView('all-news')} />
            ) : view === 'login' ? (
                <LoginPage 
                    onBack={() => setView('home')} 
                    onSignUpClick={() => setView('signup')} 
                    onLoginSuccess={handleLoginSuccess} 
                    onResetPassword={handleResetPassword}
                    users={usersList} 
                />
            ) : view === 'admin-login' ? (
                <AdminLoginPage onBack={() => setView('home')} onLoginSuccess={handleAdminLoginSuccess} users={usersList} mode="admin" />
            ) : view === 'team-login' ? (
                <AdminLoginPage onBack={() => setView('home')} onLoginSuccess={handleTeamLoginSuccess} users={usersList} mode="team" />
            ) : view === 'signup' ? (
                <SignupPage onBack={() => setView('home')} onSignInClick={() => setView('login')} onSignupSuccess={handleSignupSuccess} />
            ) : view === 'compare' ? (
                <ComparePage onBack={() => setView('home')} onAction={handleAction} user={user} />
            ) : view === 'job-portal' ? (
                <JobPortalPage onBack={() => setView('home')} onAction={handleAction} />
            ) : view === 'internship-portal' ? (
                <InternshipPortalPage onBack={() => setView('home')} />
            ) : view === 'virtual-expo' ? (
                <VirtualExpoPage onBack={() => setView('home')} />
            ) : view === 'career-finder' ? (
                <CareerFinderPage onBack={() => setView('home')} />
            ) : view === 'education-loans' ? (
                <EducationLoansPage onBack={() => setView('home')} />
            ) : view === 'roi-calculator' ? (
                <ROICalculatorPage onBack={() => setView('home')} />
            ) : view === 'post-admission' ? (
                <PostAdmissionPage onBack={() => setView('home')} />
            ) : view === 'verify-university' ? (
                <VerifyUniversityPage onBack={() => setView('home')} />
            ) : view === 'user-profile' ? (
                user ? (
                    <UserProfilePage 
                        user={user} 
                        history={activityHistory} 
                        onBack={() => setView('home')} 
                        onLogout={handleLogout} 
                        onUpdateUser={handleUpdateUser}
                        onDeleteUser={handleDeleteUser}
                        onDashboardClick={() => setView('admin-dashboard')} 
                    />
                ) : (
                    <LoginPage onBack={() => setView('home')} onSignUpClick={() => setView('signup')} onLoginSuccess={handleLoginSuccess} users={usersList} />
                )
            ) : view === 'coupons' ? (
                <CouponsPage coupons={coupons} onBack={() => setView('home')} />
            ) : view === 'features' ? (
                <FeaturesPage features={features} onBack={() => setView('home')} />
            ) : view === 'experiments' ? (
                <ExperimentsPage experiments={socialExperiments} onBack={() => setView('home')} />
            ) : view === 'apps' ? (
                <AppsPage onBack={() => setView('home')} />
            ) : view === 'youtube' ? (
                <YoutubePage onBack={() => setView('home')} />
            ) : view === 'search' ? (
                <SearchPage 
                    universities={universities} 
                    onUniversityClick={(id) => {
                        setSelectedUniversityId(id);
                        setView('profile');
                        window.scrollTo(0, 0);
                    }} 
                    onNavigate={setView} 
                />
            ) : view === 'about-us' || view === 'blog' || view === 'contact-us' || view === 'sitemap' ? (
                <StaticPageContent 
                    page={staticPages.find(p => p.slug === view) || staticPages[0]} 
                    onBack={() => setView('home')} 
                />
            ) : view === 'admin-dashboard' ? (
                <AdminDashboard 
                    onBack={() => setView('home')} universities={universities} onAddUniversity={handleAddUniversity}
                    onEditUniversity={handleEditUniversity} onDeleteUniversity={handleDeleteUniversity} newsItems={newsItems}
                    onAddNews={handleAddNews} onEditNews={handleEditNews} onDeleteNews={handleDeleteNews} mentors={mentors} onAddMentor={handleAddMentor} onEditMentor={handleEditMentor}
                    onDeleteMentor={handleDeleteMentor} seoSettings={seoSettings} onUpdateSEO={handleUpdateSEO} users={usersList}
                    activities={allActivities} siteSettings={siteSettings} onUpdateSettings={handleUpdateSettings}
                    onAddUser={handleAddUser} onDeleteUser={handleDeleteUser} onUpdateUser={handleUpdateUser} user={user}
                    coupons={coupons} onAddCoupon={handleAddCoupon} onEditCoupon={handleEditCoupon} onDeleteCoupon={handleDeleteCoupon}
                    features={features} onAddFeature={handleAddFeature} onEditFeature={handleEditFeature} onDeleteFeature={handleDeleteFeature}
                    socialExperiments={socialExperiments} onAddSocialExperiment={handleAddSocialExperiment} onEditSocialExperiment={handleEditSocialExperiment} onDeleteSocialExperiment={handleDeleteSocialExperiment}
                    apps={apps} onAddApp={handleAddApp} onEditApp={handleEditApp} onDeleteApp={handleDeleteApp}
                    youtubeLinks={youtubeLinks} onAddYoutubeLink={handleAddYoutubeLink} onEditYoutubeLink={handleEditYoutubeLink} onDeleteYoutubeLink={handleDeleteYoutubeLink}
                    newItems={newItems} onAddNewItem={handleAddNewItem} onEditNewItem={handleEditNewItem} onDeleteNewItem={handleDeleteNewItem}
                    staticPages={staticPages} onAddStaticPage={handleAddStaticPage} onEditStaticPage={handleEditStaticPage} onDeleteStaticPage={handleDeleteStaticPage}
                    notifications={notifications} onAddNotification={handleAddNotification} onEditNotification={handleEditNotification} onDeleteNotification={handleDeleteNotification}
                    reviews={reviews} onApproveReview={handleApproveReview} onDeleteReview={handleDeleteReview} onMarkSpamReview={handleMarkSpamReview}
                    onEditReview={handleEditReview}
                    applications={applications} onUpdateApplicationStatus={handleUpdateApplicationStatus}
                    onEditApplication={handleEditApplication}
                    onUpdateActivity={handleUpdateActivity}
                    onLogout={handleLogout}
                />
            ) : view === 'mentor-dashboard' ? (
                user ? (
                    <MentorDashboard 
                        user={user} 
                        mentors={mentors} 
                        activities={allActivities} 
                        onEditMentor={handleEditMentor} 
                        onUpdateUser={handleUpdateUser}
                        onUpdateActivity={handleUpdateActivity}
                        onLogout={handleLogout}
                        onBack={() => setView('home')} 
                    />
                ) : (
                    <LoginPage onBack={() => setView('home')} onSignUpClick={() => setView('signup')} onLoginSuccess={handleLoginSuccess} users={usersList} />
                )
            ) : null}
            
            {view !== 'login' && view !== 'admin-login' && view !== 'team-login' && view !== 'signup' && view !== 'admin-dashboard' && view !== 'mentor-dashboard' && (
                <>
                    <Footer onAdminClick={() => setView('admin-login')} onTeamClick={() => setView('team-login')} settings={siteSettings} />
                    <BottomNav onNavigate={(v) => { if(v === 'user-profile') handleProfileClick(); else setView(v); }} activeView={view} siteSettings={siteSettings} />
                </>
            )}
            </div>
        </ErrorBoundary>
    );
};

export default App;