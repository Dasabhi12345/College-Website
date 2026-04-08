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
import CollegeProfile from './components/CollegeProfile';
import MentorsPage from './components/MentorsPage';
import MentorProfilePage from './components/MentorProfilePage';
import AllCollegesPage from './components/AllCollegesPage';
import AllNewsPage from './components/AllNewsPage';
import NewsPostPage from './components/NewsPostPage';
import LoginPage from './components/LoginPage';
import AdminLoginPage from './components/AdminLoginPage';
import SignupPage from './components/SignupPage';
import ComparePage from './components/ComparePage';
import JobPortalPage from './components/JobPortalPage';
import InternshipPortalPage from './components/InternshipPortalPage';
import VirtualExpoPage from './components/VirtualExpoPage';
import CareerFinderPage from './components/CareerFinderPage';
import EducationLoansPage from './components/EducationLoansPage';
import ROICalculatorPage from './components/ROICalculatorPage';
import PostAdmissionPage from './components/PostAdmissionPage';
import VerifyUniversityPage from './components/VerifyUniversityPage';
import UserProfilePage from './components/UserProfilePage';
import AdminDashboard from './components/AdminDashboard';
import CouponsPage from './components/CouponsPage';
import FeaturesPage from './components/FeaturesPage';
import ExperimentsPage from './components/ExperimentsPage';
import AppsPage from './components/AppsPage';
import YoutubePage from './components/YoutubePage';
import StaticPageContent from './components/StaticPageContent';
import SearchPage from './components/SearchPage';
import MentorDashboard from './components/MentorDashboard';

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
    const [selectedNewsId, setSelectedNewsId] = useState<number | null>(null);
    const [selectedMentorId, setSelectedMentorId] = useState<number | null>(null);
    const [selectedUniversityId, setSelectedUniversityId] = useState<number | null>(null);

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

    const handleAddReview = (review: Omit<Review, 'id' | 'date' | 'status'>) => {
        const newReview: Review = {
            ...review,
            id: reviews.length > 0 ? Math.max(...reviews.map(r => r.id)) + 1 : 1,
            date: new Date().toISOString().split('T')[0],
            status: 'pending'
        };
        setReviews(prev => [newReview, ...prev]);
    };

    const handleApproveReview = (id: number) => {
        setReviews(reviews.map(r => r.id === id ? { ...r, status: 'approved' } : r));
    };

    const handleDeleteReview = (id: number) => {
        setReviews(reviews.filter(r => r.id !== id));
    };

    const handleMarkSpamReview = (id: number) => {
        setReviews(reviews.map(r => r.id === id ? { ...r, status: 'spam' } : r));
    };

    const handleEditReview = (updatedReview: Review) => {
        setReviews(prev => prev.map(r => r.id === updatedReview.id ? updatedReview : r));
    };

    const handleAddApplication = (app: Omit<CollegeApplication, 'id' | 'date' | 'timestamp' | 'status'>) => {
        const newApp: CollegeApplication = {
            ...app,
            id: applications.length > 0 ? Math.max(...applications.map(a => a.id)) + 1 : 1,
            date: new Date().toISOString().split('T')[0],
            timestamp: new Date().toLocaleTimeString(),
            status: 'Pending'
        };
        setApplications(prev => [newApp, ...prev]);
        
        // Add to allActivities for tracking in admin dashboard
        const newActivity: UserActivity = {
            id: Date.now(),
            userId: user?.id,
            type: 'application',
            title: `Applied to ${app.collegeName}`,
            date: newApp.date,
            timestamp: newApp.timestamp,
            status: 'Pending',
            details: `Course: ${app.course}`,
            userName: app.fullName,
            userEmail: user?.email || app.email,
            userPhone: app.mobile,
            userCity: app.city
        };
        setAllActivities(prev => [newActivity, ...prev]);
        setActivityHistory(prev => [newActivity, ...prev]);
    };

    const handleUpdateApplicationStatus = (id: number, status: CollegeApplication['status']) => {
        setApplications(prev => prev.map(a => a.id === id ? { ...a, status } : a));
        
        // Also update activity status
        setAllActivities(prev => prev.map(act => {
            const app = applications.find(a => a.id === id);
            if (act.type === 'application' && act.title === `Applied to ${app?.collegeName}` && act.userName === app?.fullName) {
                return { ...act, status: status as UserActivity['status'] };
            }
            return act;
        }));
    };

    const handleEditApplication = (updatedApp: CollegeApplication) => {
        setApplications(prev => prev.map(a => a.id === updatedApp.id ? updatedApp : a));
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
        const interval = setInterval(() => {
            const now = new Date();
            setNotifications(prev => prev.map(n => {
                if (!n.isSent && new Date(n.scheduledTime) <= now) {
                    // Simulated Push Notification
                    if ("Notification" in window && Notification.permission === "granted") {
                        new Notification(n.title, { body: n.message });
                    }
                    return { ...n, isSent: true };
                }
                return n;
            }));
        }, 5000); // Check every 5 seconds
        return () => clearInterval(interval);
    }, []);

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
        let currentSEO: SEOSettings | undefined;
        if (view === 'profile' && selectedUniversityId) {
            currentSEO = seoSettings.find(s => s.page === `college-${selectedUniversityId}`);
            if (!currentSEO) {
                const uni = universities.find(u => u.id === selectedUniversityId);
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
        const uni = universities.find(u => u.id === universityId);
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

    const executeAction = (type: UserActivity['type'], title: string, details?: string, currentUser?: User | null) => {
        const activeUser = currentUser || user;
        const now = new Date();
        const newActivity: UserActivity = {
            id: Date.now(),
            userId: activeUser?.id,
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
        setActivityHistory(prev => [newActivity, ...prev]);
        setAllActivities(prev => [newActivity, ...prev]);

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
                    const uni = universities.find(u => u.id === data.universityId);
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

    const handleLogout = () => {
        setUser(null);
        setView('home');
        setActivityHistory([]);
    };

    // Admin Handlers
    const handleUpdateActivity = (updatedActivity: UserActivity) => {
        setAllActivities(prev => prev.map(a => a.id === updatedActivity.id ? updatedActivity : a));
        setActivityHistory(prev => prev.map(a => a.id === updatedActivity.id ? updatedActivity : a));
    };

    const handleAddUniversity = (newUni: University) => setUniversities(prev => [newUni, ...prev]);
    const handleEditUniversity = (updatedUni: University) => setUniversities(prev => prev.map(u => u.id === updatedUni.id ? updatedUni : u));
    const handleDeleteUniversity = (id: number) => { setUniversities(prev => prev.filter(u => u.id !== id)); };
    const handleAddNews = (newNews: NewsItem) => setNewsItems(prev => [newNews, ...prev]);
    const handleEditNews = (updatedNews: NewsItem) => setNewsItems(prev => prev.map(n => n.id === updatedNews.id ? updatedNews : n));
    const handleDeleteNews = (id: number) => setNewsItems(prev => prev.filter(n => n.id !== id));
    const handleAddMentor = (newMentor: Mentor) => setMentors(prev => [newMentor, ...prev]);
    const handleEditMentor = (updatedMentor: Mentor) => setMentors(prev => prev.map(m => m.id === updatedMentor.id ? updatedMentor : m));
    const handleDeleteMentor = (id: number) => setMentors(prev => prev.filter(m => m.id !== id));
    const handleUpdateSEO = (newSeo: SEOSettings) => setSeoSettings(prev => {
        const index = prev.findIndex(p => p.page === newSeo.page);
        if (index > -1) { const updated = [...prev]; updated[index] = newSeo; return updated; }
        return [...prev, newSeo];
    });
    const handleUpdateSettings = (newSettings: SiteSettings) => setSiteSettings(newSettings);
    const handleAddUser = (newUser: User) => setUsersList(prev => [...prev, { ...newUser, id: Date.now(), joinedDate: new Date().toISOString().split('T')[0] }]);
    const handleDeleteUser = (userId: number) => setUsersList(prev => prev.filter(u => u.id !== userId));
    const handleUpdateUser = (updatedUser: User) => {
        setUsersList(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
        if (user && user.id === updatedUser.id) setUser(updatedUser);
    };

    const handleResetPassword = (email: string, newPassword: string) => {
        setUsersList(prev => prev.map(u => u.email === email ? { ...u, password: newPassword } : u));
    };

    const handleAddCoupon = (item: Coupon) => setCoupons(prev => [{ ...item, id: Date.now() }, ...prev]);
    const handleEditCoupon = (item: Coupon) => setCoupons(prev => prev.map(i => i.id === item.id ? item : i));
    const handleDeleteCoupon = (id: number) => setCoupons(prev => prev.filter(i => i.id !== id));

    const handleAddFeature = (item: FeatureItem) => setFeatures(prev => [{ ...item, id: Date.now() }, ...prev]);
    const handleEditFeature = (item: FeatureItem) => setFeatures(prev => prev.map(i => i.id === item.id ? item : i));
    const handleDeleteFeature = (id: number) => setFeatures(prev => prev.filter(i => i.id !== id));

    const handleAddSocialExperiment = (item: SocialExperimentItem) => setSocialExperiments(prev => [{ ...item, id: Date.now() }, ...prev]);
    const handleEditSocialExperiment = (item: SocialExperimentItem) => setSocialExperiments(prev => prev.map(i => i.id === item.id ? item : i));
    const handleDeleteSocialExperiment = (id: number) => setSocialExperiments(prev => prev.filter(i => i.id !== id));

    const handleAddApp = (item: AppItem) => setApps(prev => [{ ...item, id: Date.now() }, ...prev]);
    const handleEditApp = (item: AppItem) => setApps(prev => prev.map(i => i.id === item.id ? item : i));
    const handleDeleteApp = (id: number) => setApps(prev => prev.filter(i => i.id !== id));

    const handleAddYoutubeLink = (item: YoutubeLinkItem) => setYoutubeLinks(prev => [{ ...item, id: Date.now() }, ...prev]);
    const handleEditYoutubeLink = (item: YoutubeLinkItem) => setYoutubeLinks(prev => prev.map(i => i.id === item.id ? item : i));
    const handleDeleteYoutubeLink = (id: number) => setYoutubeLinks(prev => prev.filter(i => i.id !== id));

    const handleAddNewItem = (item: NewItem) => setNewItems(prev => [{ ...item, id: Date.now() }, ...prev]);
    const handleEditNewItem = (item: NewItem) => setNewItems(prev => prev.map(i => i.id === item.id ? item : i));
    const handleDeleteNewItem = (id: number) => setNewItems(prev => prev.filter(i => i.id !== id));

    const handleAddStaticPage = (item: StaticPage) => setStaticPages(prev => [{ ...item, id: Date.now(), lastUpdated: new Date().toISOString().split('T')[0] }, ...prev]);
    const handleEditStaticPage = (item: StaticPage) => setStaticPages(prev => prev.map(i => i.id === item.id ? { ...item, lastUpdated: new Date().toISOString().split('T')[0] } : i));
    const handleDeleteStaticPage = (id: number) => setStaticPages(prev => prev.filter(i => i.id !== id));

    const handleAddNotification = (n: AppNotification) => setNotifications(prev => [{ ...n, id: Date.now() }, ...prev]);
    const handleEditNotification = (n: AppNotification) => setNotifications(prev => prev.map(item => item.id === n.id ? n : item));
    const handleDeleteNotification = (id: number) => setNotifications(prev => prev.filter(n => n.id !== id));

    const handleProfileClick = () => {
        if (user && user.role && user.role !== 'student') setView('admin-dashboard');
        else setView('user-profile');
    };

    return (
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
                    university={universities.find(u => u.id === selectedUniversityId) || universities[0]}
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
    );
};

export default App;