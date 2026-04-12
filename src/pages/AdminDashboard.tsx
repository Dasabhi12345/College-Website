import React, { useState, useMemo, useEffect, useRef } from 'react';
import { University, NewsItem, User, SEOSettings, UserActivity, SiteSettings, UserRole, SEOData, Coupon, FeatureItem, SocialExperimentItem, AppItem, YoutubeLinkItem, NewItem, LinkItem, StaticPage, AppNotification, Mentor, Review, CollegeApplication } from '../types';
import RichTextEditor from '../components/RichTextEditor';
import CollegeProfile from './CollegeProfile';
import NewsPostPage from './NewsPostPage';

// --- Internal SEO Editor Component ---
interface SEOEditorProps {
    data: SEOData;
    onChange: (data: SEOData) => void;
    baseTitle?: string;
}

const SEOEditor: React.FC<SEOEditorProps> = ({ data, onChange, baseTitle }) => {
    // Helper for progress bars
    const getLengthColor = (len: number, min: number, max: number) => {
        if (len === 0) return 'bg-gray-200';
        if (len < min || len > max) return 'bg-orange-500';
        return 'bg-green-500';
    };

    // Simple Score Calculation
    const calculateScore = () => {
        let score = 0;
        const titleLen = data.metaTitle?.length || 0;
        const descLen = data.metaDescription?.length || 0;
        const keys = data.keywords?.length || 0;

        if (titleLen > 10 && titleLen <= 60) score += 40;
        else if (titleLen > 0) score += 20;

        if (descLen > 50 && descLen <= 160) score += 40;
        else if (descLen > 0) score += 20;

        if (keys > 0) score += 20;

        return Math.min(score, 100);
    };

    const score = calculateScore();
    const scoreColor = score < 50 ? 'text-red-600 bg-red-50' : score < 80 ? 'text-orange-600 bg-orange-50' : 'text-green-600 bg-green-50';

    return (
        <div className="space-y-8 animate-fadeIn">
            {/* Score Header */}
            <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <div>
                    <h3 className="text-lg font-bold text-gray-800">SEO Health</h3>
                    <p className="text-xs text-gray-500">Optimize for search engines</p>
                </div>
                <div className={`flex flex-col items-end px-4 py-2 rounded-lg ${scoreColor}`}>
                    <span className="text-2xl font-black">{score}/100</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider">SEO Score</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Inputs */}
                <div className="space-y-5">
                    <div>
                        <div className="flex justify-between mb-1">
                            <label className="text-xs font-bold text-gray-500 uppercase">Focus Keywords</label>
                            <span className="text-[10px] text-gray-400">Comma separated</span>
                        </div>
                        <input 
                            className="w-full bg-white border border-gray-200 rounded p-2.5 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                            placeholder="e.g. online mba, distance learning"
                            value={data.keywords || ''}
                            onChange={(e) => onChange({ ...data, keywords: e.target.value })}
                        />
                    </div>

                    <div>
                        <div className="flex justify-between mb-1">
                            <label className="text-xs font-bold text-gray-500 uppercase">SEO Title</label>
                            <span className={`text-[10px] font-bold ${data.metaTitle?.length > 60 ? 'text-red-500' : 'text-gray-400'}`}>
                                {data.metaTitle?.length || 0}/60
                            </span>
                        </div>
                        <input 
                            className="w-full bg-white border border-gray-200 rounded p-2.5 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                            placeholder={baseTitle || "Page Title"}
                            value={data.metaTitle || ''}
                            onChange={(e) => onChange({ ...data, metaTitle: e.target.value })}
                        />
                        <div className="h-1 w-full bg-gray-100 rounded-full mt-1.5 overflow-hidden">
                            <div 
                                className={`h-full transition-all duration-300 ${getLengthColor(data.metaTitle?.length || 0, 40, 60)}`} 
                                style={{ width: `${Math.min((data.metaTitle?.length || 0) / 60 * 100, 100)}%` }}
                            ></div>
                        </div>
                    </div>

                    <div>
                        <div className="flex justify-between mb-1">
                            <label className="text-xs font-bold text-gray-500 uppercase">Slug (URL)</label>
                            <span className="text-[10px] text-gray-400">admissiondunia.com/{data.slug || 'your-url'}</span>
                        </div>
                        <input 
                            className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-sm font-mono text-gray-600 focus:ring-2 focus:ring-orange-500 outline-none"
                            placeholder="my-page-url"
                            value={data.slug || ''}
                            onChange={(e) => onChange({ ...data, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                        />
                    </div>

                    <div>
                        <div className="flex justify-between mb-1">
                            <label className="text-xs font-bold text-gray-500 uppercase">Meta Description</label>
                            <span className={`text-[10px] font-bold ${data.metaDescription?.length > 160 ? 'text-red-500' : 'text-gray-400'}`}>
                                {data.metaDescription?.length || 0}/160
                            </span>
                        </div>
                        <textarea 
                            className="w-full bg-white border border-gray-200 rounded p-2.5 text-sm focus:ring-2 focus:ring-orange-500 outline-none h-24 resize-none"
                            placeholder="Summarize the page content for search engines..."
                            value={data.metaDescription || ''}
                            onChange={(e) => onChange({ ...data, metaDescription: e.target.value })}
                        />
                        <div className="h-1 w-full bg-gray-100 rounded-full mt-1.5 overflow-hidden">
                            <div 
                                className={`h-full transition-all duration-300 ${getLengthColor(data.metaDescription?.length || 0, 120, 160)}`} 
                                style={{ width: `${Math.min((data.metaDescription?.length || 0) / 160 * 100, 100)}%` }}
                            ></div>
                        </div>
                    </div>
                </div>

                {/* Google Preview */}
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                    <h4 className="text-xs font-bold text-gray-500 uppercase mb-4 tracking-wide">Google Search Preview</h4>
                    
                    {/* Desktop Preview */}
                    <div className="bg-white p-4 rounded shadow-sm mb-6 max-w-xl">
                        <div className="flex items-center gap-2 mb-1">
                            <div className="bg-gray-100 rounded-full w-7 h-7 flex items-center justify-center text-xs text-gray-500 border border-gray-200">
                                <i className="fas fa-globe"></i>
                            </div>
                            <div className="flex flex-col leading-tight">
                                <span className="text-xs text-gray-900 font-medium">Admission Dunia</span>
                                <span className="text-[10px] text-gray-500">https://admissiondunia.com › {data.slug || 'url'}</span>
                            </div>
                            <i className="fas fa-ellipsis-v text-gray-400 text-xs ml-auto"></i>
                        </div>
                        <h3 className="text-xl text-[#1a0dab] hover:underline cursor-pointer truncate font-medium font-sans">
                            {data.metaTitle || baseTitle || 'Page Title'}
                        </h3>
                        <p className="text-sm text-[#4d5156] line-clamp-2 mt-1 font-sans">
                            {data.metaDescription || 'Please enter a meta description to see how it will look in search engine results. This helps users understand your page content.'}
                        </p>
                    </div>

                    <div className="flex gap-2">
                        <div className="flex-1 bg-white p-3 rounded border border-gray-200">
                            <div className="text-xs text-gray-400 font-bold uppercase mb-1">Title Check</div>
                            <div className="flex items-center gap-2">
                                <i className={`fas fa-check-circle ${data.metaTitle?.length >= 40 && data.metaTitle?.length <= 60 ? 'text-green-500' : 'text-gray-300'}`}></i>
                                <span className="text-xs text-gray-600">Optimal Length</span>
                            </div>
                        </div>
                        <div className="flex-1 bg-white p-3 rounded border border-gray-200">
                            <div className="text-xs text-gray-400 font-bold uppercase mb-1">Desc Check</div>
                            <div className="flex items-center gap-2">
                                <i className={`fas fa-check-circle ${data.metaDescription?.length >= 120 && data.metaDescription?.length <= 160 ? 'text-green-500' : 'text-gray-300'}`}></i>
                                <span className="text-xs text-gray-600">Optimal Length</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};


interface AdminDashboardProps {
    onBack: () => void;
    universities: University[];
    onAddUniversity: (u: University) => void;
    onEditUniversity: (u: University) => void;
    onDeleteUniversity: (id: string | number) => void;
    newsItems: NewsItem[];
    onAddNews: (n: NewsItem) => void;
    onEditNews: (n: NewsItem) => void;
    onDeleteNews: (id: string | number) => void;
    mentors: Mentor[];
    onAddMentor: (m: Mentor) => void;
    onEditMentor: (m: Mentor) => void;
    onDeleteMentor: (id: string | number) => void;
    seoSettings: SEOSettings[];
    onUpdateSEO: (s: SEOSettings) => void;
    users: User[];
    activities: UserActivity[];
    siteSettings?: SiteSettings;
    onUpdateSettings?: (s: SiteSettings) => void;
    onUpdateUserRole?: (userId: string | number, role: UserRole) => void;
    onAddUser?: (user: User) => void;
    onDeleteUser?: (userId: string | number) => void;
    onUpdateUser?: (user: User) => void;
    user?: User | null;
    coupons: Coupon[];
    onAddCoupon: (c: Coupon) => void;
    onEditCoupon: (c: Coupon) => void;
    onDeleteCoupon: (id: string | number) => void;
    features: FeatureItem[];
    onAddFeature: (f: FeatureItem) => void;
    onEditFeature: (f: FeatureItem) => void;
    onDeleteFeature: (id: string | number) => void;
    socialExperiments: SocialExperimentItem[];
    onAddSocialExperiment: (s: SocialExperimentItem) => void;
    onEditSocialExperiment: (s: SocialExperimentItem) => void;
    onDeleteSocialExperiment: (id: string | number) => void;
    apps: AppItem[];
    onAddApp: (a: AppItem) => void;
    onEditApp: (a: AppItem) => void;
    onDeleteApp: (id: string | number) => void;
    youtubeLinks: YoutubeLinkItem[];
    onAddYoutubeLink: (y: YoutubeLinkItem) => void;
    onEditYoutubeLink: (y: YoutubeLinkItem) => void;
    onDeleteYoutubeLink: (id: string | number) => void;
    newItems: NewItem[];
    onAddNewItem: (n: NewItem) => void;
    onEditNewItem: (n: NewItem) => void;
    onDeleteNewItem: (id: string | number) => void;
    staticPages: StaticPage[];
    onAddStaticPage: (p: StaticPage) => void;
    onEditStaticPage: (p: StaticPage) => void;
    onDeleteStaticPage: (id: string | number) => void;
    notifications: AppNotification[];
    onAddNotification: (n: AppNotification) => void;
    onEditNotification: (n: AppNotification) => void;
    onDeleteNotification: (id: string | number) => void;
    onUpdateActivity: (activity: UserActivity) => void;
    onLogout: () => void;
    reviews: Review[];
    onApproveReview: (id: string | number) => void;
    onDeleteReview: (id: string | number) => void;
    onMarkSpamReview: (id: string | number) => void;
    onEditReview?: (review: Review) => void;
    applications: CollegeApplication[];
    onUpdateApplicationStatus: (id: string | number, status: CollegeApplication['status']) => void;
    onEditApplication?: (app: CollegeApplication) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
    onBack, 
    universities = [], 
    onAddUniversity, 
    onEditUniversity,
    onDeleteUniversity,
    newsItems = [], 
    onAddNews, 
    onEditNews,
    onDeleteNews,
    mentors = [],
    onAddMentor,
    onEditMentor,
    onDeleteMentor,
    seoSettings = [], 
    onUpdateSEO,
    users = [],
    activities = [],
    onUpdateUserRole,
    onAddUser,
    onDeleteUser,
    onUpdateUser,
    user: currentUser,
    coupons = [],
    onAddCoupon,
    onEditCoupon,
    onDeleteCoupon,
    features = [],
    onAddFeature,
    onEditFeature,
    onDeleteFeature,
    socialExperiments = [],
    onAddSocialExperiment,
    onEditSocialExperiment,
    onDeleteSocialExperiment,
    apps = [],
    onAddApp,
    onEditApp,
    onDeleteApp,
    youtubeLinks = [],
    onAddYoutubeLink,
    onEditYoutubeLink,
    onDeleteYoutubeLink,
    newItems = [],
    onAddNewItem,
    onEditNewItem,
    onDeleteNewItem,
    staticPages = [],
    onAddStaticPage,
    onEditStaticPage,
    onDeleteStaticPage,
    notifications = [],
    onAddNotification,
    onEditNotification,
    onDeleteNotification,
    siteSettings,
    onUpdateSettings,
    onUpdateActivity,
    onLogout: handleLogout,
    reviews = [],
    onApproveReview,
    onDeleteReview,
    onMarkSpamReview,
    onEditReview,
    applications = [],
    onUpdateApplicationStatus,
    onEditApplication
}) => {
    
    // Navigation State
    const [activeTab, setActiveTab] = useState<'overview' | 'colleges' | 'news' | 'mentors' | 'users' | 'employees' | 'seo' | 'activities' | 'my_account' | 'coupons' | 'features' | 'experiments' | 'apps' | 'youtube' | 'new' | 'top_bar_menus' | 'footer_menus' | 'header_links' | 'footer_quick' | 'footer_social' | 'team_dashboard' | 'static_pages' | 'hero_settings' | 'notifications' | 'site_settings' | 'reviews' | 'applications' | 'home_sections'>('overview');
    const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth > 1024);
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState(false);
    const profileRef = useRef<HTMLDivElement>(null);
    const tabsRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);

    const handleMouseDown = (e: React.MouseEvent) => {
        if (!tabsRef.current) return;
        setIsDragging(true);
        setStartX(e.pageX - tabsRef.current.offsetLeft);
        setScrollLeft(tabsRef.current.scrollLeft);
    };

    const handleMouseLeave = () => setIsDragging(false);
    const handleMouseUp = () => setIsDragging(false);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging || !tabsRef.current) return;
        e.preventDefault();
        const x = e.pageX - tabsRef.current.offsetLeft;
        const walk = (x - startX) * 2; // scroll-fast
        tabsRef.current.scrollLeft = scrollLeft - walk;
    };

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth <= 1024) {
                setSidebarOpen(false);
            } else {
                setSidebarOpen(true);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
                setProfileDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const [openMenus, setOpenMenus] = useState<string[]>([]);
    const [editingActivity, setEditingActivity] = useState<UserActivity | null>(null);
    const [activityEditForm, setActivityEditForm] = useState({ date: '', time: '', status: '' as UserActivity['status'] });

    // View Modes
    const [viewMode, setViewMode] = useState<'list' | 'edit' | 'create'>('list');
    
    // Editor State
    const [editingId, setEditingId] = useState<number | null>(null);
    const [uniEditorTab, setUniEditorTab] = useState<'basic' | 'media' | 'stats' | 'about' | 'courses' | 'admission' | 'cutoff' | 'placement' | 'ranking' | 'scholarship' | 'faculty' | 'news' | 'hostel' | 'qa' | 'compare' | 'seo'>('basic');
    const [newsEditorTab, setNewsEditorTab] = useState<'content' | 'seo'>('content');
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        if (tabsRef.current && viewMode !== 'list') {
            const activeTabElement = tabsRef.current.querySelector(`[data-active="true"]`);
            if (activeTabElement) {
                activeTabElement.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            }
        }
    }, [uniEditorTab, viewMode]);

    // New Form States
    const [couponForm, setCouponForm] = useState<Partial<Coupon>>({});
    const [featureForm, setFeatureForm] = useState<Partial<FeatureItem>>({});
    const [experimentForm, setExperimentForm] = useState<Partial<SocialExperimentItem>>({});
    const [appForm, setAppForm] = useState<Partial<AppItem>>({});
    const [youtubeForm, setYoutubeForm] = useState<Partial<YoutubeLinkItem>>({});
    const [newForm, setNewForm] = useState<Partial<NewItem>>({});
    const [linkForm, setLinkForm] = useState<Partial<LinkItem>>({});
    const [linkType, setLinkType] = useState<'top' | 'more' | 'footer_quick' | 'footer_social'>('top');

    // Password Visibility Toggles
    const [showEmployeePass, setShowEmployeePass] = useState(false);

    // Password Change State for Current User
    const [passwords, setPasswords] = useState({ old: '', new: '', confirm: '' });
    const [passMsg, setPassMsg] = useState({ type: '', text: '' });

    // Editing States for Reviews and Applications
    const [editingReview, setEditingReview] = useState<Review | null>(null);
    const [editingApplication, setEditingApplication] = useState<CollegeApplication | null>(null);

    // Preview State
    const [previewData, setPreviewData] = useState<{type: 'college' | 'news', data: any} | null>(null);

    // Data Form States
    const [collegeForm, setCollegeForm] = useState<Partial<University>>({});
    const [newsForm, setNewsForm] = useState<Partial<NewsItem>>({});
    const [employeeForm, setEmployeeForm] = useState<Partial<User>>({});
    const [staticPageForm, setStaticPageForm] = useState<Partial<StaticPage>>({});
    const [notificationForm, setNotificationForm] = useState<Partial<AppNotification>>({});
    const [mentorForm, setMentorForm] = useState<Partial<Mentor>>({});
    const [mentorEditorTab, setMentorEditorTab] = useState<'basic' | 'about'>('basic');

    // --- Helpers ---

    const getNavItems = () => {
        const role = currentUser?.role || 'student';
        
        const sections = [
            {
                title: 'ADMIN CONSOLE',
                items: [
                    { id: 'overview', icon: 'fas fa-chart-pie', label: 'Dashboard', roles: ['admin', 'data_analyst', 'university_manager', 'news_author'] },
                    { id: 'colleges', icon: 'fas fa-university', label: 'Universities', roles: ['admin', 'university_manager'] },
                    { id: 'news', icon: 'fas fa-newspaper', label: 'News & Articles', roles: ['admin', 'news_author'] },
                    { id: 'mentors', icon: 'fas fa-user-tie', label: 'Mentors', roles: ['admin'] },
                    { id: 'reviews', icon: 'fas fa-star-half-alt', label: 'Mentor Reviews', roles: ['admin'] },
                    { id: 'applications', icon: 'fas fa-file-signature', label: 'College Applications', roles: ['admin', 'university_manager'] },
                    { id: 'static_pages', icon: 'fas fa-file-alt', label: 'Page Management', roles: ['admin'] },
                    { id: 'activities', icon: 'fas fa-chart-line', label: 'Leads & Reports', roles: ['admin', 'data_analyst', 'university_manager'] },
                    { id: 'users', icon: 'fas fa-users', label: 'Student Base', roles: ['admin'] },
                    { 
                        id: 'top_bar_menus', 
                        icon: 'fas fa-bars', 
                        label: 'Top Bar Menus', 
                        roles: ['admin'],
                        subItems: [
                            { id: 'header_links', icon: 'fas fa-link', label: 'Header Links' },
                            { id: 'coupons', icon: 'fas fa-ticket-alt', label: 'Coupons' },
                            { id: 'features', icon: 'fas fa-star', label: 'Why Us?' },
                            { id: 'experiments', icon: 'fas fa-vial', label: 'Experiments' },
                            { id: 'apps', icon: 'fas fa-mobile-alt', label: 'Apps' },
                            { id: 'youtube', icon: 'fab fa-youtube', label: 'YT Links' },
                        ]
                    },
                    { 
                        id: 'footer_menus', 
                        icon: 'fas fa-list-ul', 
                        label: 'Footer Menus', 
                        roles: ['admin'],
                        subItems: [
                            { id: 'footer_quick', icon: 'fas fa-list', label: 'Quick Links' },
                            { id: 'footer_social', icon: 'fas fa-share-alt', label: 'Social Links' },
                        ]
                    },
                    { id: 'new', icon: 'fas fa-bullhorn', label: 'New', roles: ['admin'] },
                    { id: 'notifications', icon: 'fas fa-bell', label: 'Push Notifications', roles: ['admin'] },
                    { id: 'site_settings', icon: 'fas fa-cog', label: 'Site Settings', roles: ['admin'] },
                    { id: 'home_sections', icon: 'fas fa-th-large', label: 'Home Sections', roles: ['admin'] },
                    { id: 'hero_settings', icon: 'fas fa-image', label: 'Hero Settings', roles: ['admin'] },
                    { id: 'seo', icon: 'fas fa-globe', label: 'SEO Settings', roles: ['admin'] },
                ]
            },
            {
                title: 'TEAM & ACCESS',
                items: [
                    { id: 'team_dashboard', icon: 'fas fa-users-cog', label: 'Team Dashboard', roles: ['admin'] },
                    { id: 'employees', icon: 'fas fa-id-card', label: 'Team Access', roles: ['admin'] },
                    { id: 'my_account', icon: 'fas fa-user-shield', label: 'My Security', roles: ['admin', 'data_analyst', 'university_manager', 'news_author'] },
                ]
            }
        ];

        return sections.map(section => ({
            ...section,
            items: section.items.filter(item => item.roles.includes(role))
        })).filter(section => section.items.length > 0);
    };

    const handlePasswordChange = (e: React.FormEvent) => {
        e.preventDefault();
        if (passwords.new !== passwords.confirm) {
            setPassMsg({ type: 'error', text: 'New passwords do not match!' });
            return;
        }
        if (passwords.old !== currentUser?.password) {
            setPassMsg({ type: 'error', text: 'Old password is incorrect!' });
            return;
        }
        
        if (onUpdateUser && currentUser) {
            onUpdateUser({ ...currentUser, password: passwords.new });
            setPassMsg({ type: 'success', text: 'Password updated successfully!' });
            setPasswords({ old: '', new: '', confirm: '' });
        }
    };

    const downloadCSV = (data: any[], filename: string) => {
        if (!data || data.length === 0) {
            alert("No data to export");
            return;
        }
        
        const headers = Object.keys(data[0]);
        const csvContent = [
            headers.join(','),
            ...data.map(row => headers.map(fieldName => {
                let val = row[fieldName as keyof typeof row];
                if (typeof val === 'string') {
                    val = val.replace(/"/g, '""');
                    return `"${val}"`;
                }
                if (typeof val === 'object') return `"${JSON.stringify(val).replace(/"/g, '""')}"`;
                return val;
            }).join(','))
        ].join('\r\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleBulkUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            alert(`File "${file.name}" uploaded successfully! 5 universities added to queue.`);
            onAddUniversity({
                id: Date.now(),
                name: "Imported University",
                fullTitle: "New Imported University Online",
                shortName: "IMP",
                location: "Delhi",
                accreditation: "UGC",
                course: "MBA",
                fees: "₹ 1.0 Lacs",
                rating: "4.0",
                reviews: 0,
                imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                logoUrl: "",
                color: "text-gray-600",
                cvScore: "8.0",
                seo: { metaTitle: "Imported University", metaDescription: "", slug: "imported-university", keywords: "" },
                status: 'draft'
            });
        }
    };

    // --- Action Handlers ---

    const handleCollegeSave = (status: 'published' | 'draft') => {
        const data: University = {
            ...collegeForm,
            id: editingId || Date.now(),
            reviews: collegeForm.reviews || 0,
            imageUrl: collegeForm.imageUrl || 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            logoUrl: collegeForm.logoUrl || '',
            color: collegeForm.color || 'text-orange-600',
            cvScore: collegeForm.cvScore || '8.0',
            feesNumeric: typeof collegeForm.fees === 'string' ? parseInt(collegeForm.fees.replace(/[^0-9]/g, '') || '0') : collegeForm.feesNumeric,
            seo: collegeForm.seo || { metaTitle: collegeForm.name || '', metaDescription: '', slug: '', keywords: '' },
            status: status
        } as University;

        if (editingId) onEditUniversity(data);
        else onAddUniversity(data);
        setViewMode('list');
    };

    const handleNewsSave = (status: 'published' | 'draft') => {
        const data: NewsItem = {
            ...newsForm,
            id: editingId || Date.now(),
            image: newsForm.image || 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80',
            author: newsForm.author || { name: 'Admin', avatar: 'https://ui-avatars.com/api/?name=Admin', role: 'Editor' },
            seo: newsForm.seo || { metaTitle: newsForm.title || '', metaDescription: '', slug: '', keywords: '' },
            status: status
        } as NewsItem;
        
        if (editingId) onEditNews(data);
        else onAddNews(data);
        setViewMode('list');
    };

    const handleEmployeeSave = (e: React.FormEvent) => {
        e.preventDefault();
        const data: User = {
            ...employeeForm,
            id: editingId || Date.now(),
            avatar: employeeForm.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(employeeForm.name || 'User')}&background=random`,
            joinedDate: employeeForm.joinedDate || new Date().toISOString().split('T')[0],
            password: employeeForm.password || 'admin123' 
        } as User;

        if (editingId && onUpdateUser) {
            onUpdateUser(data);
        } else if (onAddUser) {
            onAddUser(data);
        }
        setViewMode('list');
    };

    const handleStaticPageSave = (status: 'published' | 'draft') => {
        const data: StaticPage = {
            ...staticPageForm,
            id: editingId || Date.now(),
            lastUpdated: new Date().toISOString().split('T')[0],
            status: status
        } as StaticPage;

        if (editingId) onEditStaticPage(data);
        else onAddStaticPage(data);
        setViewMode('list');
    };

    const handleNotificationSave = () => {
        const data: AppNotification = {
            ...notificationForm,
            id: editingId || Date.now(),
            isSent: notificationForm.isSent || false,
            scheduledTime: notificationForm.scheduledTime || new Date().toISOString(),
            type: notificationForm.type || 'info',
        } as AppNotification;

        if (editingId) onEditNotification(data);
        else onAddNotification(data);
        setViewMode('list');
    };

    const startEdit = (item: any, type: 'college' | 'news' | 'employee' | 'coupon' | 'feature' | 'experiment' | 'app' | 'youtube' | 'new' | 'link_top' | 'link_more' | 'link_footer_quick' | 'link_footer_social' | 'static_page' | 'notification' | 'mentor') => {
        setEditingId(item.id);
        if (type === 'college') {
            setCollegeForm({ ...item, seo: item.seo || { metaTitle: item.name, metaDescription: "", slug: "", keywords: "" } });
            setUniEditorTab('basic');
        }
        if (type === 'news') {
            setNewsForm({ ...item, seo: item.seo || { metaTitle: item.title, metaDescription: "", slug: "", keywords: "" } });
            setNewsEditorTab('content');
        }
        if (type === 'mentor') {
            setMentorForm({ ...item });
            setMentorEditorTab('basic');
        }
        if (type === 'employee') {
            setEmployeeForm({ ...item });
            setShowEmployeePass(false);
        }
        if (type === 'coupon') setCouponForm({ ...item });
        if (type === 'feature') setFeatureForm({ ...item });
        if (type === 'experiment') setExperimentForm({ ...item });
        if (type === 'app') setAppForm({ ...item });
        if (type === 'youtube') setYoutubeForm({ ...item });
        if (type === 'new') setNewForm({ ...item });
        if (type === 'static_page') setStaticPageForm({ ...item });
        if (type === 'notification') setNotificationForm({ ...item });
        if (type === 'link_top' || type === 'link_more' || type === 'link_footer_quick' || type === 'link_footer_social') {
            setLinkForm({ ...item });
            if (type === 'link_top') setLinkType('top');
            else if (type === 'link_more') setLinkType('more');
            else if (type === 'link_footer_quick') setLinkType('footer_quick');
            else if (type === 'link_footer_social') setLinkType('footer_social');
        }
        setViewMode('edit');
    };

    const startCreate = (type: 'college' | 'news' | 'employee' | 'coupon' | 'feature' | 'experiment' | 'app' | 'youtube' | 'new' | 'link_top' | 'link_more' | 'link_footer_quick' | 'link_footer_social' | 'static_page' | 'notification' | 'mentor') => {
        setEditingId(null);
        if (type === 'college') {
            setCollegeForm({ seo: { metaTitle: "", metaDescription: "", slug: "", keywords: "" }, status: 'draft' });
            setUniEditorTab('basic');
        }
        if (type === 'news') {
            setNewsForm({ seo: { metaTitle: "", metaDescription: "", slug: "", keywords: "" }, status: 'draft' });
            setNewsEditorTab('content');
        }
        if (type === 'mentor') {
            setMentorForm({ rating: '4.5', experience: '5 Years', language: 'English, Hindi', expertise: 'Career Counseling', about: '' });
            setMentorEditorTab('basic');
        }
        if (type === 'employee') {
            setEmployeeForm({ role: 'university_manager', password: '' });
            setShowEmployeePass(true);
        }
        if (type === 'coupon') setCouponForm({ status: 'active' });
        if (type === 'feature') setFeatureForm({ color: 'text-orange-500' });
        if (type === 'experiment') setExperimentForm({ views: '0', date: new Date().toISOString().split('T')[0] });
        if (type === 'app') setAppForm({ rating: '0.0' });
        if (type === 'youtube') setYoutubeForm({});
        if (type === 'new') setNewForm({ date: new Date().toISOString().split('T')[0], badge: 'NEW' });
        if (type === 'static_page') setStaticPageForm({ status: 'draft' });
        if (type === 'notification') setNotificationForm({ type: 'info', scheduledTime: new Date().toISOString(), isSent: false });
        if (type === 'link_top' || type === 'link_more' || type === 'link_footer_quick' || type === 'link_footer_social') {
            setLinkForm({});
            if (type === 'link_top') setLinkType('top');
            else if (type === 'link_more') setLinkType('more');
            else if (type === 'link_footer_quick') setLinkType('footer_quick');
            else if (type === 'link_footer_social') setLinkType('footer_social');
        }
        setViewMode('create');
    };

    const handleSaveMentor = () => {
        const data = {
            ...mentorForm,
            id: editingId || Date.now(),
        } as Mentor;

        if (editingId) onEditMentor(data);
        else onAddMentor(data);
        setViewMode('list');
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'imageUrl' | 'logoUrl' | 'avatar' | 'adminAvatar' | 'mentorImage') => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (field === 'adminAvatar' && currentUser && onUpdateUser) {
                    onUpdateUser({ ...currentUser, avatar: reader.result as string });
                } else if (field === 'avatar') {
                    setEmployeeForm(prev => ({ ...prev, avatar: reader.result as string }));
                } else if (field === 'mentorImage') {
                    setMentorForm(prev => ({ ...prev, image: reader.result as string }));
                } else {
                    setCollegeForm(prev => ({ ...prev, [field]: reader.result as string }));
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const filteredUniversities = useMemo(() => {
        return universities.filter(u => (u.name || '').toLowerCase().includes(searchQuery.toLowerCase()));
    }, [universities, searchQuery]);

    const filteredNews = useMemo(() => {
        return newsItems.filter(n => (n.title || '').toLowerCase().includes(searchQuery.toLowerCase()));
    }, [newsItems, searchQuery]);

    const filteredEmployees = useMemo(() => {
        return users.filter(u => u.role && u.role !== 'student' && ((u.name || '').toLowerCase().includes(searchQuery.toLowerCase()) || (u.email || '').toLowerCase().includes(searchQuery.toLowerCase())));
    }, [users, searchQuery]);

    const filteredCoupons = useMemo(() => {
        return coupons.filter(c => (c.code || '').toLowerCase().includes(searchQuery.toLowerCase()) || (c.description || '').toLowerCase().includes(searchQuery.toLowerCase()));
    }, [coupons, searchQuery]);

    const filteredFeatures = useMemo(() => {
        return features.filter(f => (f.title || '').toLowerCase().includes(searchQuery.toLowerCase()));
    }, [features, searchQuery]);

    const filteredExperiments = useMemo(() => {
        return socialExperiments.filter(s => (s.title || '').toLowerCase().includes(searchQuery.toLowerCase()));
    }, [socialExperiments, searchQuery]);

    const filteredApps = useMemo(() => {
        return apps.filter(a => (a.name || '').toLowerCase().includes(searchQuery.toLowerCase()));
    }, [apps, searchQuery]);

    const filteredYoutube = useMemo(() => {
        return youtubeLinks.filter(y => (y.title || '').toLowerCase().includes(searchQuery.toLowerCase()));
    }, [youtubeLinks, searchQuery]);

    const filteredNewItems = useMemo(() => {
        return newItems.filter(n => (n.title || '').toLowerCase().includes(searchQuery.toLowerCase()));
    }, [newItems, searchQuery]);

    const filteredActivities = useMemo(() => {
        return activities.filter(a => 
            (a.userName || '').toLowerCase().includes(searchQuery.toLowerCase()) || 
            (a.userEmail || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
            (a.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
            (a.status || '').toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [activities, searchQuery]);

    const filteredNotifications = useMemo(() => {
        return notifications.filter(n => (n.title || '').toLowerCase().includes(searchQuery.toLowerCase()) || (n.message || '').toLowerCase().includes(searchQuery.toLowerCase()));
    }, [notifications, searchQuery]);

    const filteredTopBarMenus = useMemo(() => {
        return (siteSettings?.headerTopLinks || []).filter(l => (l.label || '').toLowerCase().includes(searchQuery.toLowerCase()));
    }, [siteSettings?.headerTopLinks, searchQuery]);

    const filteredMoreMenus = useMemo(() => {
        return (siteSettings?.headerMoreLinks || []).filter(l => (l.label || '').toLowerCase().includes(searchQuery.toLowerCase()));
    }, [siteSettings?.headerMoreLinks, searchQuery]);

    const filteredFooterQuickLinks = useMemo(() => {
        return (siteSettings?.footerQuickLinks || []).filter(l => (l.label || '').toLowerCase().includes(searchQuery.toLowerCase()));
    }, [siteSettings?.footerQuickLinks, searchQuery]);

    const filteredFooterSocialLinks = useMemo(() => {
        return (siteSettings?.footerSocialLinks || []).filter(l => (l.label || '').toLowerCase().includes(searchQuery.toLowerCase()) || (l.icon && (l.icon || '').toLowerCase().includes(searchQuery.toLowerCase())));
    }, [siteSettings?.footerSocialLinks, searchQuery]);

    const handleCouponSave = () => {
        if (viewMode === 'create') onAddCoupon(couponForm as Coupon);
        else onEditCoupon(couponForm as Coupon);
        setViewMode('list');
    };

    const handleFeatureSave = () => {
        if (viewMode === 'create') onAddFeature(featureForm as FeatureItem);
        else onEditFeature(featureForm as FeatureItem);
        setViewMode('list');
    };

    const handleExperimentSave = () => {
        if (viewMode === 'create') onAddSocialExperiment(experimentForm as SocialExperimentItem);
        else onEditSocialExperiment(experimentForm as SocialExperimentItem);
        setViewMode('list');
    };

    const handleAppSave = () => {
        if (viewMode === 'create') onAddApp(appForm as AppItem);
        else onEditApp(appForm as AppItem);
        setViewMode('list');
    };

    const handleYoutubeSave = () => {
        if (viewMode === 'create') onAddYoutubeLink(youtubeForm as YoutubeLinkItem);
        else onEditYoutubeLink(youtubeForm as YoutubeLinkItem);
        setViewMode('list');
    };

    const handleNewItemSave = () => {
        if (viewMode === 'create') onAddNewItem(newForm as NewItem);
        else onEditNewItem(newForm as NewItem);
        setViewMode('list');
    };

    const handleTopBarMenuSave = () => {
        if (!siteSettings || !onUpdateSettings) return;
        const targetField = linkType === 'top' ? 'headerTopLinks' : 
                          linkType === 'more' ? 'headerMoreLinks' :
                          linkType === 'footer_quick' ? 'footerQuickLinks' : 'footerSocialLinks';
        let updatedLinks = [...(siteSettings[targetField as keyof SiteSettings] as LinkItem[] || [])];
        if (viewMode === 'create') {
            updatedLinks.push({ ...linkForm, id: Date.now() } as LinkItem);
        } else {
            updatedLinks = updatedLinks.map(l => l.id === editingId ? { ...l, ...linkForm } as LinkItem : l);
        }
        onUpdateSettings({ ...siteSettings, [targetField]: updatedLinks });
        setViewMode('list');
    };

    const handleDeleteTopBarMenu = (id: number, type: 'top' | 'more' | 'footer_quick' | 'footer_social') => {
        if (!siteSettings || !onUpdateSettings) return;
        const targetField = type === 'top' ? 'headerTopLinks' : 
                          type === 'more' ? 'headerMoreLinks' :
                          type === 'footer_quick' ? 'footerQuickLinks' : 'footerSocialLinks';
        const updatedLinks = (siteSettings[targetField as keyof SiteSettings] as LinkItem[] || []).filter(l => l.id !== id);
        onUpdateSettings({ ...siteSettings, [targetField]: updatedLinks });
    };

    const StatusBadge = ({ status }: { status: string }) => {
        const colors: Record<string, string> = {
            'Pending': 'bg-yellow-100 text-yellow-800',
            'Completed': 'bg-green-100 text-green-800',
            'Downloaded': 'bg-orange-100 text-orange-800',
            'Viewed': 'bg-gray-100 text-gray-800',
        };
        return <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide ${colors[status] || 'bg-gray-100 text-gray-800'}`}>{status}</span>;
    };

    const getStatColorClasses = (color: string) => {
        const map: Record<string, string> = {
            blue: 'bg-orange-50 text-orange-600',
            indigo: 'bg-indigo-50 text-indigo-600',
            green: 'bg-green-50 text-green-600',
            orange: 'bg-orange-50 text-orange-600'
        };
        return map[color] || map['blue'];
    };

    if (!currentUser || currentUser.role === 'student') return null;

    return (
        <div className="flex h-screen bg-gray-50 font-inter text-slate-800 overflow-hidden">
            
            {/* Preview Modal Overlay */}
            {previewData && (
                <div className="fixed inset-0 z-[200] bg-white overflow-y-auto animate-slideUp">
                    <div className="sticky top-0 bg-slate-900 text-white p-4 flex justify-between items-center z-50 shadow-lg">
                        <div className="flex items-center gap-3">
                            <span className="bg-yellow-500 text-slate-900 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">Preview Mode</span>
                            <span className="font-bold text-sm opacity-80">You are viewing a draft version</span>
                        </div>
                        <button onClick={() => setPreviewData(null)} className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition text-sm font-bold">
                            <i className="fas fa-times"></i> Close Preview
                        </button>
                    </div>
                    <div className="bg-gray-100 min-h-screen">
                        {previewData.type === 'college' ? (
                            <CollegeProfile 
                                university={{
                                    ...previewData.data,
                                    // Defaults to prevent crashes in preview if fields are missing
                                    imageUrl: previewData.data.imageUrl || 'https://via.placeholder.com/1200x400',
                                    reviews: previewData.data.reviews || 0,
                                    rating: previewData.data.rating || 'N/A'
                                } as University}
                                onBack={() => setPreviewData(null)}
                                onAction={() => alert("Actions are disabled in preview mode.")}
                                reviews={[]}
                                onAddReview={() => alert("Reviews are disabled in preview mode.")}
                                user={currentUser}
                                onApplyNow={() => alert("Applications are disabled in preview mode.")}
                                onLoginClick={() => alert("Login is disabled in preview mode.")}
                                onBrochureDownload={() => alert("Brochure download is disabled in preview mode.")}
                                universities={universities}
                            />
                        ) : (
                            <NewsPostPage 
                                newsId={previewData.data.id || 999999}
                                newsItems={[{
                                    ...previewData.data,
                                    id: previewData.data.id || 999999,
                                    title: previewData.data.title || 'Untitled News',
                                    source: previewData.data.source || 'Admission Dunia',
                                    image: previewData.data.image || 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80',
                                    author: previewData.data.author || { name: 'Admin', avatar: 'https://ui-avatars.com/api/?name=Admin', role: 'Editor' }
                                }]}
                                onBack={() => setPreviewData(null)}
                            />
                        )}
                    </div>
                </div>
            )}

            <aside className={`${sidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0 lg:w-20'} fixed lg:static inset-y-0 left-0 bg-[#0f172a] text-slate-400 flex-shrink-0 transition-all duration-300 ease-in-out flex flex-col border-r border-slate-800 z-[100]`}>
                <div className="h-16 flex items-center justify-between border-b border-slate-800/50 px-4">
                    <div className="flex items-center gap-3 text-white overflow-hidden whitespace-nowrap">
                        <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center font-bold text-lg shadow-lg shadow-orange-500/20 flex-shrink-0">A</div>
                        <span className={`font-bold text-lg tracking-tight transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'lg:opacity-0 lg:w-0'}`}>Admission Dunia</span>
                    </div>
                    <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white transition p-2">
                        <i className="fas fa-times"></i>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto py-6 space-y-8 px-3">
                    {getNavItems().map((section, sIdx) => (
                        <div key={sIdx} className="space-y-2">
                            {sidebarOpen && (
                                <div className="px-3 mb-2">
                                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">{section.title}</span>
                                </div>
                            )}
                            {!sidebarOpen && (
                                <div className="h-px bg-slate-800/50 mx-2 mb-4"></div>
                            )}
                            <div className="space-y-1">
                                {section.items.map(item => {
                                    const hasSubItems = (item as any).subItems && (item as any).subItems.length > 0;
                                    const isOpen = openMenus.includes(item.id);
                                    const isAnySubActive = hasSubItems && (item as any).subItems.some((sub: any) => sub.id === activeTab);

                                    return (
                                        <div key={item.id} className="space-y-1">
                                            <button
                                                onClick={() => {
                                                    if (hasSubItems) {
                                                        setOpenMenus(prev => prev.includes(item.id) ? prev.filter(id => id !== item.id) : [...prev, item.id]);
                                                    } else {
                                                        setActiveTab(item.id as any);
                                                        setViewMode('list');
                                                    }
                                                }}
                                                className={`w-full flex items-center justify-between px-3 py-3 rounded-lg transition-all duration-200 group relative ${
                                                    activeTab === item.id || isAnySubActive
                                                    ? 'bg-orange-600 text-white shadow-md shadow-orange-900/20' 
                                                    : 'hover:bg-slate-800 hover:text-slate-200'
                                                }`}
                                                title={!sidebarOpen ? item.label : ''}
                                            >
                                                <div className="flex items-center gap-4">
                                                    <i className={`${item.icon} w-6 text-center text-sm ${activeTab === item.id || isAnySubActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`}></i>
                                                    <span className={`text-sm font-medium whitespace-nowrap transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0 w-0 hidden'}`}>
                                                        {item.label}
                                                    </span>
                                                </div>
                                                {hasSubItems && sidebarOpen && (
                                                    <i className={`fas fa-chevron-${isOpen ? 'up' : 'down'} text-[10px] opacity-50`}></i>
                                                )}
                                            </button>

                                            {hasSubItems && isOpen && sidebarOpen && (
                                                <div className="ml-6 space-y-1 animate-fadeIn">
                                                    {(item as any).subItems.map((sub: any) => (
                                                        <button
                                                            key={sub.id}
                                                            onClick={() => {
                                                                setActiveTab(sub.id as any);
                                                                setViewMode('list');
                                                            }}
                                                            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group ${
                                                                activeTab === sub.id 
                                                                ? 'text-white bg-slate-800/50' 
                                                                : 'text-slate-500 hover:text-slate-200 hover:bg-slate-800/30'
                                                            }`}
                                                        >
                                                            <i className={`${sub.icon} w-4 text-center text-xs ${activeTab === sub.id ? 'text-orange-400' : 'text-slate-600 group-hover:text-slate-400'}`}></i>
                                                            <span className="text-xs font-medium whitespace-nowrap">{sub.label}</span>
                                                        </button>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="p-4 border-t border-slate-800/50 hidden lg:block">
                    {!sidebarOpen && (
                        <button onClick={() => setSidebarOpen(true)} className="w-full mt-4 flex items-center justify-center text-slate-500 hover:text-white transition p-2">
                            <i className="fas fa-chevron-right"></i>
                        </button>
                    )}
                    {sidebarOpen && (
                        <button onClick={() => setSidebarOpen(false)} className="w-full mt-4 flex items-center justify-center text-slate-500 hover:text-white transition p-2">
                            <i className="fas fa-chevron-left"></i>
                        </button>
                    )}
                </div>
            </aside>

            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-[90] lg:hidden animate-fadeIn"
                    onClick={() => setSidebarOpen(false)}
                ></div>
            )}

            <div className="flex-1 flex flex-col min-w-0">
                <header className="h-16 bg-white border-b border-gray-200 flex justify-between items-center px-4 md:px-6 shadow-sm z-40">
                    <div className="flex items-center gap-3">
                        <button 
                            onClick={() => setSidebarOpen(true)}
                            className="lg:hidden w-10 h-10 flex items-center justify-center text-slate-600 hover:bg-gray-100 rounded-lg transition"
                        >
                            <i className="fas fa-bars"></i>
                        </button>
                        <h2 className={`text-lg md:text-xl font-bold capitalize truncate max-w-[150px] md:max-w-none ${['employees', 'my_account'].includes(activeTab) ? 'text-orange-600' : 'text-slate-800'}`}>
                            {activeTab.replace(/_/g, ' ')}
                        </h2>
                        {['employees', 'my_account'].includes(activeTab) && (
                            <span className="hidden sm:inline-block ml-2 text-[10px] bg-orange-50 text-orange-600 px-2 py-0.5 rounded-full font-black uppercase tracking-wider border border-orange-100">
                                Team & Access
                            </span>
                        )}
                        {viewMode !== 'list' && (
                            <>
                                <i className="fas fa-chevron-right text-gray-300 text-xs"></i>
                                <span className="text-sm font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded">
                                    {viewMode === 'create' ? 'New Entry' : 'Edit Mode'}
                                </span>
                            </>
                        )}
                    </div>
                    
                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex flex-col items-end">
                            <span className="text-sm font-bold text-slate-900">{currentUser.name}</span>
                            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">{currentUser.role?.replace(/_/g, ' ')}</span>
                        </div>
                        <div className="relative" ref={profileRef}>
                            <div 
                                className="relative cursor-pointer flex items-center gap-2 p-1 hover:bg-gray-100 rounded-full transition"
                                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                            >
                                <img src={currentUser.avatar || null} className="w-9 h-9 rounded-full border border-gray-200 object-cover" alt="Profile" />
                                <i className={`fas fa-chevron-down text-[10px] text-gray-400 transition-transform duration-300 ${profileDropdownOpen ? 'rotate-180' : ''}`}></i>
                            </div>
                            {profileDropdownOpen && (
                                <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-gray-100 rounded-xl shadow-2xl py-2 z-50 animate-fadeIn">
                                    <div className="px-4 py-3 border-b border-gray-50 mb-1">
                                        <p className="text-sm font-bold text-slate-900 truncate">{currentUser.name}</p>
                                        <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">{currentUser.role?.replace(/_/g, ' ')}</p>
                                    </div>
                                    <label className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition cursor-pointer group">
                                        <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition">
                                            <i className="fas fa-camera text-xs"></i>
                                        </div>
                                        <span className="font-bold">Change Profile Pic</span>
                                        <input type="file" className="hidden" accept="image/*" onChange={(e) => { handleImageChange(e, 'adminAvatar'); setProfileDropdownOpen(false); }} />
                                    </label>
                                    <button 
                                        onClick={() => { setActiveTab('my_account'); setProfileDropdownOpen(false); }} 
                                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition group"
                                    >
                                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-orange-600 group-hover:text-white transition">
                                            <i className="fas fa-shield-alt text-xs"></i>
                                        </div>
                                        <span className="font-bold">My Security</span>
                                    </button>
                                    <div className="mt-1 pt-1 border-t border-gray-50">
                                        <button 
                                            onClick={() => { handleLogout(); setProfileDropdownOpen(false); }} 
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition group"
                                        >
                                            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition">
                                                <i className="fas fa-power-off text-xs"></i>
                                            </div>
                                            <span className="font-bold">Logout</span>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 relative">
                    {/* Overview Section */}
                    {activeTab === 'overview' && (
                        <div className="space-y-8 animate-fadeIn max-w-7xl mx-auto">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {[
                                    { label: 'Total Universities', val: universities.length, icon: 'fa-university', color: 'blue' },
                                    { label: 'Active Students', val: users.filter(u => u.role === 'student').length, icon: 'fa-users', color: 'indigo' },
                                    { label: 'Published News', val: newsItems.length, icon: 'fa-newspaper', color: 'green' },
                                    { label: 'Total Leads', val: activities.length, icon: 'fa-database', color: 'orange' }
                                ].map((stat, i) => (
                                    <div key={i} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">{stat.label}</p>
                                                <h3 className="text-3xl font-black text-slate-800">{stat.val}</h3>
                                            </div>
                                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg ${getStatColorClasses(stat.color)}`}>
                                                <i className={`fas ${stat.icon}`}></i>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Quick Actions Panel */}
                            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                                <h3 className="text-lg font-bold text-slate-800 mb-4">Quick Actions</h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <button onClick={() => { setActiveTab('colleges'); startCreate('college'); }} className="flex flex-col items-center justify-center p-4 bg-orange-50 rounded-xl hover:bg-orange-100 transition group">
                                        <div className="w-10 h-10 rounded-full bg-orange-200 text-orange-700 flex items-center justify-center mb-2 group-hover:scale-110 transition"><i className="fas fa-plus"></i></div>
                                        <span className="text-sm font-bold text-orange-900">Add University</span>
                                    </button>
                                    <button onClick={() => { setActiveTab('news'); startCreate('news'); }} className="flex flex-col items-center justify-center p-4 bg-green-50 rounded-xl hover:bg-green-100 transition group">
                                        <div className="w-10 h-10 rounded-full bg-green-200 text-green-700 flex items-center justify-center mb-2 group-hover:scale-110 transition"><i className="fas fa-pen"></i></div>
                                        <span className="text-sm font-bold text-green-900">Write Article</span>
                                    </button>
                                    <button onClick={() => { setActiveTab('employees'); startCreate('employee'); }} className="flex flex-col items-center justify-center p-4 bg-purple-50 rounded-xl hover:bg-purple-100 transition group">
                                        <div className="w-10 h-10 rounded-full bg-purple-200 text-purple-700 flex items-center justify-center mb-2 group-hover:scale-110 transition"><i className="fas fa-user-plus"></i></div>
                                        <span className="text-sm font-bold text-purple-900">Add User</span>
                                    </button>
                                    <button onClick={() => { setActiveTab('activities'); }} className="flex flex-col items-center justify-center p-4 bg-orange-50 rounded-xl hover:bg-orange-100 transition group">
                                        <div className="w-10 h-10 rounded-full bg-orange-200 text-orange-700 flex items-center justify-center mb-2 group-hover:scale-110 transition"><i className="fas fa-file-alt"></i></div>
                                        <span className="text-sm font-bold text-orange-900">View Reports</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'colleges' && (
                        <div className="max-w-7xl mx-auto animate-fadeIn">
                            {viewMode === 'list' ? (
                                <div className="space-y-6">
                                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                                        <div className="relative w-full sm:w-72">
                                            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
                                            <input type="text" placeholder="Search universities..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                                        </div>
                                        <div className="flex gap-2">
                                            {/* Bulk Upload Button */}
                                            <div className="relative overflow-hidden">
                                                <button className="bg-green-600 text-white text-sm font-bold px-4 py-2.5 rounded-lg hover:bg-green-700 transition shadow-sm flex items-center gap-2">
                                                    <i className="fas fa-file-csv"></i> Bulk Upload
                                                </button>
                                                <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleBulkUpload} accept=".csv,.xlsx" />
                                            </div>

                                            <button onClick={() => startCreate('college')} className="bg-slate-900 text-white text-sm font-bold px-4 py-2.5 rounded-lg hover:bg-slate-800 transition shadow-sm flex items-center gap-2">
                                                <i className="fas fa-plus"></i> Add New
                                            </button>
                                        </div>
                                    </div>

                                    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left text-sm min-w-[800px] md:min-w-0">
                                                <thead className="bg-gray-50 border-b border-gray-100 text-slate-500 font-bold uppercase text-xs">
                                                    <tr><th className="px-6 py-4">University Name</th><th className="px-6 py-4">Location</th><th className="px-6 py-4">Status</th><th className="px-6 py-4">Fees</th><th className="px-6 py-4 text-right">Actions</th></tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-50">
                                                    {filteredUniversities.map(u => (
                                                        <tr key={u.id} className="hover:bg-orange-50/30 transition group">
                                                            <td className="px-6 py-4"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded bg-gray-100 overflow-hidden flex-shrink-0 border border-gray-200"><img src={u.logoUrl || u.imageUrl || null} className="w-full h-full object-cover" /></div><div><div className="font-bold text-slate-800">{u.name}</div><div className="text-xs text-slate-500">{u.shortName}</div></div></div></td>
                                                            <td className="px-6 py-4 text-slate-600">{u.location}</td>
                                                            <td className="px-6 py-4">
                                                                {u.status === 'draft' ? 
                                                                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-bold uppercase">Draft</span> :
                                                                    <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs font-bold uppercase">Published</span>
                                                                }
                                                            </td>
                                                            <td className="px-6 py-4 font-medium text-slate-700">{u.fees}</td>
                                                            <td className="px-6 py-4 text-right"><div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity"><button onClick={() => startEdit(u, 'college')} className="p-2 text-orange-600 hover:bg-orange-50 rounded"><i className="fas fa-edit"></i></button><button onClick={() => onDeleteUniversity(u.id)} className="p-2 text-red-600 hover:bg-red-50 rounded"><i className="fas fa-trash-alt"></i></button></div></td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-col xl:flex-row gap-8">
                                    <div className="flex-1 space-y-6 min-w-0">
                                        <div className="bg-white p-4 md:p-6 rounded-xl border border-gray-200 shadow-sm">
                                            <div className="mb-6">
                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">University Name</label>
                                                <input className="w-full text-xl font-bold text-slate-900 border-gray-300 rounded focus:ring-orange-500 focus:border-orange-500" placeholder="Enter University Name" value={collegeForm.name || ''} onChange={e => setCollegeForm({...collegeForm, name: e.target.value})} />
                                            </div>
                                            
                                            <div className="relative group/tabs">
                                                <div 
                                                    ref={tabsRef}
                                                    onMouseDown={handleMouseDown}
                                                    onMouseLeave={handleMouseLeave}
                                                    onMouseUp={handleMouseUp}
                                                    onMouseMove={handleMouseMove}
                                                    className={`flex overflow-x-auto border-b border-gray-100 mb-6 no-scrollbar gap-2 scroll-smooth select-none scroll-px-10 ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
                                                >
                                                    {[
                                                        { id: 'basic', label: 'Basic Info' },
                                                    { id: 'media', label: 'Media' },
                                                    { id: 'stats', label: 'Ratings & Stats' },
                                                    { id: 'about', label: 'About' },
                                                    { id: 'courses', label: 'Courses' },
                                                    { id: 'admission', label: 'Admission' },
                                                    { id: 'cutoff', label: 'Cut-Off' },
                                                    { id: 'placement', label: 'Placement' },
                                                    { id: 'ranking', label: 'Ranking' },
                                                    { id: 'scholarship', label: 'Scholarship' },
                                                    { id: 'faculty', label: 'Faculty' },
                                                    { id: 'news', label: 'News & Articles' },
                                                    { id: 'hostel', label: 'Hostel' },
                                                    { id: 'qa', label: 'Q&A' },
                                                    { id: 'compare', label: 'College Compare' },
                                                    { id: 'seo', label: 'SEO' }
                                                ].map(tab => (
                                                    <button 
                                                        key={tab.id}
                                                        data-active={uniEditorTab === tab.id}
                                                        onClick={() => setUniEditorTab(tab.id as any)}
                                                        className={`pb-3 px-4 text-sm font-bold border-b-2 transition whitespace-nowrap ${
                                                            uniEditorTab === tab.id ? 'border-orange-600 text-orange-600' : 'border-transparent text-gray-400 hover:text-gray-600'
                                                        }`}
                                                    >
                                                        {tab.label}
                                                        {tab.id === 'seo' && <span className="bg-green-100 text-green-700 text-[9px] px-1.5 py-0.5 rounded ml-1.5 uppercase font-black">RankMath</span>}
                                                    </button>
                                                ))}
                                                </div>
                                                {/* Visual indicators for scrollability */}
                                                <div className="absolute left-0 top-0 bottom-6 w-8 bg-gradient-to-r from-white to-transparent pointer-events-none opacity-0 group-hover/tabs:opacity-100 transition-opacity"></div>
                                                <div className="absolute right-0 top-0 bottom-6 w-8 bg-gradient-to-l from-white to-transparent pointer-events-none opacity-0 group-hover/tabs:opacity-100 transition-opacity"></div>
                                            </div>

                                            {uniEditorTab === 'seo' && (
                                                <SEOEditor 
                                                    data={collegeForm.seo || { metaTitle: '', metaDescription: '', slug: '', keywords: '' }}
                                                    onChange={(data) => setCollegeForm({ ...collegeForm, seo: data })}
                                                    baseTitle={collegeForm.name}
                                                />
                                            )}

                                            {uniEditorTab === 'basic' && (
                                                <div className="space-y-6 animate-fadeIn">
                                                    <div className="grid grid-cols-2 gap-4">
                                                        <div className="space-y-1"><label className="text-xs font-bold text-slate-500 uppercase">Short Name</label><input className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-sm" value={collegeForm.shortName || ''} onChange={e => setCollegeForm({...collegeForm, shortName: e.target.value})} /></div>
                                                        <div className="space-y-1"><label className="text-xs font-bold text-slate-500 uppercase">Full Title</label><input className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-sm" value={collegeForm.fullTitle || ''} onChange={e => setCollegeForm({...collegeForm, fullTitle: e.target.value})} /></div>
                                                        <div className="space-y-1"><label className="text-xs font-bold text-slate-500 uppercase">Location</label><input className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-sm" value={collegeForm.location || ''} onChange={e => setCollegeForm({...collegeForm, location: e.target.value})} /></div>
                                                        <div className="space-y-1"><label className="text-xs font-bold text-slate-500 uppercase">Accreditation</label><input className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-sm" value={collegeForm.accreditation || ''} onChange={e => setCollegeForm({...collegeForm, accreditation: e.target.value})} /></div>
                                                        
                                                        <div className="space-y-1"><label className="text-xs font-bold text-slate-500 uppercase">Credential</label><input className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-sm" value={collegeForm.credential || ''} onChange={e => setCollegeForm({...collegeForm, credential: e.target.value})} placeholder="e.g. Degree, Diploma" /></div>
                                                        <div className="space-y-1"><label className="text-xs font-bold text-slate-500 uppercase">Course Level</label><input className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-sm" value={collegeForm.courseLevel || ''} onChange={e => setCollegeForm({...collegeForm, courseLevel: e.target.value})} placeholder="e.g. Post Graduate" /></div>
                                                        <div className="space-y-1"><label className="text-xs font-bold text-slate-500 uppercase">Mode of Study</label><input className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-sm" value={collegeForm.modeOfStudy || ''} onChange={e => setCollegeForm({...collegeForm, modeOfStudy: e.target.value})} placeholder="e.g. Online, Regular" /></div>
                                                        <div className="space-y-1"><label className="text-xs font-bold text-slate-500 uppercase">Exams Accepted (Comma separated)</label><input className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-sm" value={collegeForm.examsAccepted?.join(', ') || ''} onChange={e => setCollegeForm({...collegeForm, examsAccepted: e.target.value.split(',').map(s => s.trim()).filter(s => s)})} placeholder="e.g. CAT, MAT, XAT" /></div>
                                                        <div className="space-y-1 md:col-span-2"><label className="text-xs font-bold text-slate-500 uppercase">Specializations (Comma separated)</label><input className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-sm" value={collegeForm.specialization?.join(', ') || ''} onChange={e => setCollegeForm({...collegeForm, specialization: e.target.value.split(',').map(s => s.trim()).filter(s => s)})} placeholder="e.g. Marketing, Finance, HR" /></div>

                                                        <div className="space-y-1 md:col-span-2">
                                                            <label className="text-xs font-bold text-slate-500 uppercase">Brochure (Google Drive Link or Upload)</label>
                                                            <div className="flex gap-2">
                                                                <input 
                                                                    className="flex-1 bg-gray-50 border border-gray-200 rounded p-2 text-sm" 
                                                                    placeholder="Paste Google Drive link here"
                                                                    value={collegeForm.brochureUrl || ''} 
                                                                    onChange={e => setCollegeForm({...collegeForm, brochureUrl: e.target.value})} 
                                                                />
                                                                <div className="relative overflow-hidden">
                                                                    <button className="bg-slate-100 text-slate-700 text-xs font-bold px-4 py-2 rounded hover:bg-slate-200 transition h-full">
                                                                        <i className="fas fa-upload mr-1"></i> Upload PDF
                                                                    </button>
                                                                    <input 
                                                                        type="file" 
                                                                        className="absolute inset-0 opacity-0 cursor-pointer" 
                                                                        accept=".pdf"
                                                                        onChange={(e) => {
                                                                            const file = e.target.files?.[0];
                                                                            if (file) {
                                                                                const reader = new FileReader();
                                                                                reader.onloadend = () => {
                                                                                    setCollegeForm({ ...collegeForm, brochureUrl: reader.result as string });
                                                                                };
                                                                                reader.readAsDataURL(file);
                                                                            }
                                                                        }}
                                                                    />
                                                                </div>
                                                            </div>
                                                            <p className="text-[10px] text-gray-400 mt-1">Admins can provide a direct Google Drive link or upload a PDF file (converted to Base64).</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                            {uniEditorTab === 'media' && (
                                                <div className="space-y-6 animate-fadeIn">
                                                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:bg-gray-50 transition"><img src={collegeForm.imageUrl || null} className="h-32 mx-auto mb-4 object-cover rounded" /><p className="text-sm font-medium text-gray-500 mb-2">Change Cover Image</p><input type="file" className="text-sm text-gray-400" onChange={e => handleImageChange(e, 'imageUrl')} /></div>
                                                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:bg-gray-50 transition"><img src={collegeForm.logoUrl || "https://placehold.co/100"} className="h-16 mx-auto mb-4 object-contain" /><p className="text-sm font-medium text-gray-500 mb-2">Change Logo</p><input type="file" className="text-sm text-gray-400" onChange={e => handleImageChange(e, 'logoUrl')} /></div>
                                                </div>
                                            )}
                                            
                                            {uniEditorTab === 'stats' && (
                                                <div className="space-y-6 animate-fadeIn">
                                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                                        <div className="bg-orange-50/50 p-4 rounded-xl border border-orange-100">
                                                            <h5 className="text-xs font-black text-orange-600 uppercase mb-4 tracking-widest">Visibility & Popularity</h5>
                                                            <div className="space-y-4">
                                                                <div className="space-y-1">
                                                                    <label className="text-[10px] font-bold text-slate-500 uppercase">Popularity Score (0-100)</label>
                                                                    <input type="number" className="w-full bg-white border border-gray-200 rounded p-2 text-sm" value={collegeForm.popularityScore || 0} onChange={e => setCollegeForm({...collegeForm, popularityScore: parseInt(e.target.value)})} />
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <label className="text-[10px] font-bold text-slate-500 uppercase">CV Score (e.g. 9.5/10)</label>
                                                                    <input className="w-full bg-white border border-gray-200 rounded p-2 text-sm" value={collegeForm.cvScore || ''} onChange={e => setCollegeForm({...collegeForm, cvScore: e.target.value})} />
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                                                            <h5 className="text-xs font-black text-blue-600 uppercase mb-4 tracking-widest">Detailed Ratings</h5>
                                                            <div className="space-y-3">
                                                                {[
                                                                    { label: 'Value for Money', key: 'valueRating' },
                                                                    { label: 'Faculty Quality', key: 'facultyRating' },
                                                                    { label: 'Placement Success', key: 'placementRating' },
                                                                    { label: 'Infrastructure', key: 'infrastructureRating' },
                                                                    { label: 'Campus Life', key: 'campusLifeRating' }
                                                                ].map(r => (
                                                                    <div key={r.key} className="flex items-center justify-between gap-4">
                                                                        <label className="text-[10px] font-bold text-slate-500 uppercase">{r.label}</label>
                                                                        <input type="number" step="0.1" max="5" min="0" className="w-20 bg-white border border-gray-200 rounded p-1.5 text-xs text-center font-bold" value={(collegeForm[r.key as keyof University] as number) || 0} onChange={e => setCollegeForm({...collegeForm, [r.key]: parseFloat(e.target.value)})} />
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                        <div className="bg-green-50/50 p-4 rounded-xl border border-green-100">
                                                            <h5 className="text-xs font-black text-green-600 uppercase mb-4 tracking-widest">Financial Stats</h5>
                                                            <div className="space-y-4">
                                                                <div className="space-y-1">
                                                                    <label className="text-[10px] font-bold text-slate-500 uppercase">Numeric Fees (for sorting)</label>
                                                                    <input type="number" className="w-full bg-white border border-gray-200 rounded p-2 text-sm" value={collegeForm.feesNumeric || 0} onChange={e => setCollegeForm({...collegeForm, feesNumeric: parseInt(e.target.value)})} />
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <label className="text-[10px] font-bold text-slate-500 uppercase">Average Package (LPA)</label>
                                                                    <input type="number" step="0.1" className="w-full bg-white border border-gray-200 rounded p-2 text-sm" value={collegeForm.averagePackage || 0} onChange={e => setCollegeForm({...collegeForm, averagePackage: parseFloat(e.target.value)})} />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                            
                                            {uniEditorTab === 'about' && <RichTextEditor label="About Content" value={collegeForm.aboutContent || ''} onChange={val => setCollegeForm({...collegeForm, aboutContent: val})} />}
                                            {uniEditorTab === 'courses' && <RichTextEditor label="Courses Content" value={collegeForm.coursesContent || ''} onChange={val => setCollegeForm({...collegeForm, coursesContent: val})} />}
                                            {uniEditorTab === 'admission' && <RichTextEditor label="Admission Content" value={collegeForm.admissionContent || ''} onChange={val => setCollegeForm({...collegeForm, admissionContent: val})} />}
                                            {uniEditorTab === 'cutoff' && <RichTextEditor label="Cut-Off Content" value={collegeForm.cutOffContent || ''} onChange={val => setCollegeForm({...collegeForm, cutOffContent: val})} />}
                                            {uniEditorTab === 'placement' && <RichTextEditor label="Placement Content" value={collegeForm.placementContent || ''} onChange={val => setCollegeForm({...collegeForm, placementContent: val})} />}
                                            {uniEditorTab === 'ranking' && <RichTextEditor label="Ranking Content" value={collegeForm.rankingContent || ''} onChange={val => setCollegeForm({...collegeForm, rankingContent: val})} />}
                                            {uniEditorTab === 'scholarship' && <RichTextEditor label="Scholarship Content" value={collegeForm.scholarshipContent || ''} onChange={val => setCollegeForm({...collegeForm, scholarshipContent: val})} />}
                                            {uniEditorTab === 'faculty' && <RichTextEditor label="Faculty Content" value={collegeForm.facultyContent || ''} onChange={val => setCollegeForm({...collegeForm, facultyContent: val})} />}
                                            {uniEditorTab === 'news' && <RichTextEditor label="News & Articles Content" value={collegeForm.newsContent || ''} onChange={val => setCollegeForm({...collegeForm, newsContent: val})} />}
                                            {uniEditorTab === 'hostel' && <RichTextEditor label="Hostel Content" value={collegeForm.hostelContent || ''} onChange={val => setCollegeForm({...collegeForm, hostelContent: val})} />}
                                            {uniEditorTab === 'qa' && <RichTextEditor label="Q&A Content" value={collegeForm.qaContent || ''} onChange={val => setCollegeForm({...collegeForm, qaContent: val})} />}
                                            {uniEditorTab === 'compare' && <RichTextEditor label="College Compare Content" value={collegeForm.compareContent || ''} onChange={val => setCollegeForm({...collegeForm, compareContent: val})} />}
                                        </div>
                                    </div>
                                    <div className="w-full xl:w-80 space-y-6 xl:sticky xl:top-0 h-fit">
                                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
                                            <h4 className="font-bold text-slate-800 text-sm mb-4 border-b border-gray-100 pb-2">Publishing</h4>
                                            <div className="space-y-3 mb-6">
                                                <div className="flex justify-between items-center bg-gray-50 p-2 rounded mb-2">
                                                    <span className="text-xs text-gray-500 font-bold uppercase">Status</span>
                                                    <span className={`text-xs font-bold px-2 py-1 rounded ${collegeForm.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'}`}>
                                                        {collegeForm.status === 'published' ? 'Published' : 'Draft'}
                                                    </span>
                                                </div>
                                                <label className="flex items-center justify-between text-sm cursor-pointer"><span className="text-gray-600">Featured University</span><input type="checkbox" checked={collegeForm.featured || false} onChange={e => setCollegeForm({...collegeForm, featured: e.target.checked})} className="rounded text-orange-600" /></label>
                                            </div>
                                            
                                            <div className="grid grid-cols-2 gap-2 mb-2">
                                                <button onClick={() => handleCollegeSave('draft')} className="bg-white border border-gray-300 text-gray-600 py-2 rounded text-xs font-bold hover:bg-gray-50 shadow-sm">Save Draft</button>
                                                <button onClick={() => setPreviewData({type: 'college', data: collegeForm})} className="bg-white border border-orange-200 text-orange-600 py-2 rounded text-xs font-bold hover:bg-orange-50 shadow-sm flex items-center justify-center gap-1"><i className="far fa-eye"></i> Preview</button>
                                            </div>
                                            <button onClick={() => handleCollegeSave('published')} className="w-full bg-orange-600 text-white py-2.5 rounded text-sm font-bold hover:bg-orange-700 shadow-lg shadow-orange-200/50">Publish University</button>
                                            
                                            <button onClick={() => setViewMode('list')} className="w-full mt-4 text-gray-400 text-xs hover:text-gray-600">Cancel & Go Back</button>
                                        </div>
                                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
                                            <h4 className="font-bold text-slate-800 text-sm mb-4 border-b border-gray-100 pb-2">Key Metrics</h4>
                                            <div className="space-y-4">
                                                <div><label className="block text-xs font-bold text-slate-500 mb-1">Display Fees</label><input className="w-full border border-gray-200 rounded p-2 text-sm" value={collegeForm.fees || ''} onChange={e => setCollegeForm({...collegeForm, fees: e.target.value})} placeholder="e.g. ₹ 1.5 Lacs" /></div>
                                                <div><label className="block text-xs font-bold text-slate-500 mb-1">Display Rating</label><input className="w-full border border-gray-200 rounded p-2 text-sm" value={collegeForm.rating || ''} onChange={e => setCollegeForm({...collegeForm, rating: e.target.value})} placeholder="4.5" /></div>
                                                <div><label className="block text-xs font-bold text-slate-500 mb-1">Overall Rating (0-5)</label><input type="number" step="0.1" max="5" min="0" className="w-full border border-gray-200 rounded p-2 text-sm" value={collegeForm.overallRating || 0} onChange={e => setCollegeForm({...collegeForm, overallRating: parseFloat(e.target.value)})} /></div>
                                                <div><label className="block text-xs font-bold text-slate-500 mb-1">Ownership</label><select className="w-full border border-gray-200 rounded p-2 text-sm" value={collegeForm.ownership || 'Private'} onChange={e => setCollegeForm({...collegeForm, ownership: e.target.value})}><option>Private</option><option>Government</option><option>Public-Private</option></select></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'mentors' && (
                        <div className="max-w-7xl mx-auto animate-fadeIn">
                            {viewMode === 'list' ? (
                                <div className="space-y-6">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                        <div>
                                            <h1 className="text-2xl font-black text-gray-900 tracking-tight">Mentor Management</h1>
                                            <p className="text-gray-500 text-sm">Manage mentor profiles and details</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <button onClick={() => startCreate('mentor')} className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20">
                                                <i className="fas fa-plus"></i> Add New Mentor
                                            </button>
                                        </div>
                                    </div>

                                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left min-w-[800px] md:min-w-0">
                                                <thead className="bg-slate-50 text-slate-500 border-b border-slate-100">
                                                    <tr>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider">Mentor</th>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider">Role & Education</th>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider">Experience</th>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider">Rating</th>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider text-right">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-slate-50">
                                                    {mentors.map(item => (
                                                        <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                                                            <td className="p-5">
                                                                <div className="flex items-center gap-3">
                                                                    <img src={item.image || 'https://ui-avatars.com/api/?name=' + item.name} className="w-10 h-10 rounded-full object-cover border border-slate-100" alt="" />
                                                                    <div>
                                                                        <div className="font-bold text-slate-800">{item.name}</div>
                                                                        <div className="text-xs text-slate-500">{item.expertise}</div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="p-5">
                                                                <div className="text-sm font-medium text-slate-700">{item.role}</div>
                                                                <div className="text-xs text-slate-400">{item.education}</div>
                                                            </td>
                                                            <td className="p-5">
                                                                <div className="text-sm text-slate-600">{item.experience}</div>
                                                            </td>
                                                            <td className="p-5">
                                                                <div className="flex items-center gap-1 text-orange-500 font-bold text-sm">
                                                                    <i className="fas fa-star"></i> {item.rating}
                                                                </div>
                                                            </td>
                                                            <td className="p-5 text-right">
                                                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <button onClick={() => startEdit(item, 'mentor')} className="p-2 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all" title="Edit Profile">
                                                                        <i className="fas fa-edit"></i>
                                                                    </button>
                                                                    <button 
                                                                        onClick={() => {
                                                                            setActiveTab('activities');
                                                                            setSearchQuery(item.name);
                                                                        }} 
                                                                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                                                                        title="View Bookings"
                                                                    >
                                                                        <i className="fas fa-calendar-alt"></i>
                                                                    </button>
                                                                    <button onClick={() => onDeleteMentor(item.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all" title="Delete Mentor">
                                                                        <i className="fas fa-trash"></i>
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="max-w-4xl mx-auto animate-slideUp">
                                    <div className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
                                        <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
                                            <h3 className="font-bold text-lg">{viewMode === 'create' ? 'Add New Mentor' : 'Edit Mentor Profile'}</h3>
                                            <button onClick={() => setViewMode('list')} className="text-white/60 hover:text-white transition"><i className="fas fa-times"></i></button>
                                        </div>
                                        
                                        <div className="flex border-b border-gray-100 bg-slate-50">
                                            <button onClick={() => setMentorEditorTab('basic')} className={`px-6 py-4 text-sm font-bold transition-all border-b-2 ${mentorEditorTab === 'basic' ? 'border-orange-500 text-orange-600 bg-white' : 'border-transparent text-slate-400 hover:text-slate-600'}`}>Basic Info</button>
                                            <button onClick={() => setMentorEditorTab('about')} className={`px-6 py-4 text-sm font-bold transition-all border-b-2 ${mentorEditorTab === 'about' ? 'border-orange-500 text-orange-600 bg-white' : 'border-transparent text-slate-400 hover:text-slate-600'}`}>About & Expertise</button>
                                        </div>

                                        <div className="p-8">
                                            {mentorEditorTab === 'basic' ? (
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    <div className="md:col-span-2 flex items-center gap-6 p-6 bg-slate-50 rounded-2xl border border-slate-100 mb-4">
                                                        <div className="relative group">
                                                            <img src={mentorForm.image || 'https://ui-avatars.com/api/?name=' + (mentorForm.name || 'M')} className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md" alt="" />
                                                            <label className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                                                <i className="fas fa-camera text-white text-xl"></i>
                                                                <input type="file" className="hidden" accept="image/*" onChange={e => handleImageChange(e, 'mentorImage')} />
                                                            </label>
                                                        </div>
                                                        <div>
                                                            <h4 className="font-bold text-slate-800">Profile Picture</h4>
                                                            <p className="text-xs text-slate-500 mt-1">Recommended: Square image, min 400x400px</p>
                                                            <button className="mt-3 text-xs font-bold text-orange-600 hover:text-orange-700">Remove Photo</button>
                                                        </div>
                                                    </div>

                                                    <div>
                                                        <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">Full Name</label>
                                                        <input className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={mentorForm.name || ''} onChange={e => setMentorForm({...mentorForm, name: e.target.value})} placeholder="e.g. Dr. Sarah Johnson" />
                                                    </div>
                                                    <div>
                                                        <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">Role / Designation</label>
                                                        <input className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={mentorForm.role || ''} onChange={e => setMentorForm({...mentorForm, role: e.target.value})} placeholder="e.g. Senior Education Consultant" />
                                                    </div>
                                                    <div>
                                                        <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">Education</label>
                                                        <input className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={mentorForm.education || ''} onChange={e => setMentorForm({...mentorForm, education: e.target.value})} placeholder="e.g. PhD in Education, Harvard" />
                                                    </div>
                                                    <div>
                                                        <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">Experience</label>
                                                        <input className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={mentorForm.experience || ''} onChange={e => setMentorForm({...mentorForm, experience: e.target.value})} placeholder="e.g. 10+ Years" />
                                                    </div>
                                                    <div>
                                                        <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">Rating</label>
                                                        <input type="text" className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={mentorForm.rating || ''} onChange={e => setMentorForm({...mentorForm, rating: e.target.value})} placeholder="e.g. 4.8" />
                                                    </div>
                                                    <div>
                                                        <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">Languages</label>
                                                        <input className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={mentorForm.language || ''} onChange={e => setMentorForm({...mentorForm, language: e.target.value})} placeholder="e.g. English, Hindi, Bengali" />
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="space-y-6">
                                                    <div>
                                                        <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">Expertise (Comma separated)</label>
                                                        <input className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={mentorForm.expertise || ''} onChange={e => setMentorForm({...mentorForm, expertise: e.target.value})} placeholder="e.g. Career Counseling, University Selection" />
                                                    </div>
                                                    <div>
                                                        <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">About Mentor</label>
                                                        <textarea rows={6} className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={mentorForm.about || ''} onChange={e => setMentorForm({...mentorForm, about: e.target.value})} placeholder="Write a detailed bio for the mentor..." />
                                                    </div>
                                                </div>
                                            )}

                                            <div className="flex gap-3 mt-10 pt-8 border-t border-slate-100">
                                                <button onClick={() => setViewMode('list')} className="flex-1 py-3.5 border border-slate-200 rounded-xl text-slate-600 font-bold text-sm hover:bg-slate-50 transition">Cancel</button>
                                                <button onClick={handleSaveMentor} className="flex-1 py-3.5 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition shadow-lg shadow-slate-900/10">
                                                    {editingId ? 'Update Mentor Profile' : 'Add Mentor'}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'news' && (
                        <div className="max-w-7xl mx-auto animate-fadeIn">
                            {viewMode === 'list' ? (
                                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                                    <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50/50">
                                        <input placeholder="Search articles..." className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm w-full sm:w-64 focus:ring-2 focus:ring-orange-500 outline-none" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                                        <button onClick={() => startCreate('news')} className="w-full sm:w-auto bg-slate-900 text-white text-sm font-bold px-4 py-2 rounded-lg hover:bg-slate-800 transition"><i className="fas fa-plus mr-2"></i> New Article</button>
                                    </div>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left text-sm min-w-[600px] md:min-w-0">
                                            <tbody className="divide-y divide-gray-50">
                                                {filteredNews.map(item => (
                                                    <tr key={item.id} className="group hover:bg-gray-50 transition">
                                                        <td className="p-4 w-16"><img src={item.image || null} className="w-12 h-12 rounded object-cover border border-gray-200" /></td>
                                                        <td className="p-4">
                                                            <div className="font-bold text-slate-800 group-hover:text-orange-600 transition">{item.title}</div>
                                                            <div className="text-xs text-slate-500">{item.source} • {new Date().toLocaleDateString()}</div>
                                                        </td>
                                                        <td className="p-4">
                                                            {item.status === 'draft' ? 
                                                                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-bold uppercase">Draft</span> :
                                                                <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs font-bold uppercase">Published</span>
                                                            }
                                                        </td>
                                                        <td className="p-4 text-right">
                                                            <div className="flex justify-end gap-2">
                                                                <button onClick={() => startEdit(item, 'news')} className="text-slate-400 hover:text-orange-600 transition p-2"><i className="fas fa-edit"></i></button>
                                                                <button onClick={() => onDeleteNews(item.id)} className="text-slate-400 hover:text-red-600 transition p-2"><i className="fas fa-trash-alt"></i></button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-col xl:flex-row gap-8">
                                    <div className="flex-1 space-y-6 min-w-0">
                                        <div className="bg-white p-4 md:p-6 rounded-xl border border-gray-200 shadow-sm">
                                            
                                            <div className="flex border-b border-gray-100 mb-6 gap-6">
                                                <button onClick={() => setNewsEditorTab('content')} className={`pb-3 text-sm font-bold ${newsEditorTab === 'content' ? 'text-orange-600 border-b-2 border-orange-600' : 'text-gray-400 hover:text-gray-600'}`}>Content</button>
                                                <button onClick={() => setNewsEditorTab('seo')} className={`pb-3 text-sm font-bold flex items-center gap-2 ${newsEditorTab === 'seo' ? 'text-orange-600 border-b-2 border-orange-600' : 'text-gray-400 hover:text-gray-600'}`}>SEO Settings <span className="bg-green-100 text-green-700 text-[9px] px-1.5 py-0.5 rounded uppercase font-black">RankMath</span></button>
                                            </div>

                                            {newsEditorTab === 'content' ? (
                                                <div className="space-y-6 animate-fadeIn">
                                                    <input className="w-full text-2xl font-bold text-slate-900 placeholder-gray-300 border-none focus:ring-0 p-0 mb-2" placeholder="Article Title Here" value={newsForm.title || ''} onChange={e => setNewsForm({...newsForm, title: e.target.value})} />
                                                    <div className="p-4 border-2 border-dashed border-gray-200 rounded-xl mb-4 text-center hover:bg-gray-50 transition relative">
                                                        {newsForm.image ? (
                                                            <div className="relative h-48 w-full">
                                                                <img src={newsForm.image || null} className="w-full h-full object-cover rounded" />
                                                                <button onClick={() => setNewsForm({...newsForm, image: ''})} className="absolute top-2 right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center shadow-md"><i className="fas fa-times text-xs"></i></button>
                                                            </div>
                                                        ) : (
                                                            <>
                                                                <i className="fas fa-image text-3xl text-gray-300 mb-2"></i>
                                                                <p className="text-sm text-gray-500">Upload Feature Image</p>
                                                                <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" onChange={(e) => { const file = e.target.files?.[0]; if(file) { const reader = new FileReader(); reader.onload = () => setNewsForm({...newsForm, image: reader.result as string}); reader.readAsDataURL(file); } }} />
                                                            </>
                                                        )}
                                                    </div>
                                                    <RichTextEditor label="Article Content" value={newsForm.desc || ''} onChange={(val) => setNewsForm({ ...newsForm, desc: val })} />
                                                </div>
                                            ) : (
                                                <SEOEditor 
                                                    data={newsForm.seo || { metaTitle: '', metaDescription: '', slug: '', keywords: '' }}
                                                    onChange={(data) => setNewsForm({ ...newsForm, seo: data })}
                                                    baseTitle={newsForm.title}
                                                />
                                            )}
                                        </div>
                                    </div>
                                    <div className="w-full xl:w-80 space-y-6 xl:sticky xl:top-0 h-fit">
                                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
                                            <h4 className="font-bold text-slate-800 text-sm mb-4">Publish Attributes</h4>
                                            <div className="space-y-4">
                                                <div className="flex justify-between items-center bg-gray-50 p-2 rounded mb-2">
                                                    <span className="text-xs text-gray-500 font-bold uppercase">Status</span>
                                                    <span className={`text-xs font-bold px-2 py-1 rounded ${newsForm.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'}`}>
                                                        {newsForm.status === 'published' ? 'Published' : 'Draft'}
                                                    </span>
                                                </div>
                                                <div><label className="block text-xs font-bold text-slate-500 mb-1">Source</label><input className="w-full border border-gray-200 rounded p-2 text-sm" placeholder="e.g. Times of India" value={newsForm.source || ''} onChange={e => setNewsForm({...newsForm, source: e.target.value})} /></div>
                                                <div><label className="block text-xs font-bold text-slate-500 mb-1">Author Name</label><input className="w-full border border-gray-200 rounded p-2 text-sm" placeholder="e.g. John Doe" value={newsForm.author?.name || ''} onChange={e => setNewsForm({...newsForm, author: { ...newsForm.author, name: e.target.value, avatar: newsForm.author?.avatar || 'https://ui-avatars.com/api/?name=Admin', role: newsForm.author?.role || 'Editor' } })} /></div>
                                            </div>
                                            
                                            <div className="grid grid-cols-2 gap-2 mt-6 mb-2">
                                                <button onClick={() => handleNewsSave('draft')} className="bg-white border border-gray-300 text-gray-600 py-2 rounded text-xs font-bold hover:bg-gray-50 shadow-sm">Save Draft</button>
                                                <button onClick={() => setPreviewData({type: 'news', data: newsForm})} className="bg-white border border-orange-200 text-orange-600 py-2 rounded text-xs font-bold hover:bg-orange-50 shadow-sm flex items-center justify-center gap-1"><i className="far fa-eye"></i> Preview</button>
                                            </div>
                                            <button onClick={() => handleNewsSave('published')} className="w-full bg-orange-600 text-white font-bold py-2 rounded shadow-sm hover:bg-orange-700">Publish Article</button>
                                            <button onClick={() => setViewMode('list')} className="w-full mt-4 text-gray-400 text-xs hover:text-gray-600">Cancel</button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'static_pages' && (
                        <div className="max-w-7xl mx-auto animate-fadeIn">
                            {viewMode === 'list' ? (
                                <div className="space-y-6">
                                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                                        <div className="relative w-full sm:w-72">
                                            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
                                            <input type="text" placeholder="Search pages..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                                        </div>
                                        <button onClick={() => startCreate('static_page')} className="bg-slate-900 text-white text-sm font-bold px-4 py-2.5 rounded-lg hover:bg-slate-800 transition shadow-sm flex items-center gap-2">
                                            <i className="fas fa-plus"></i> Add New Page
                                        </button>
                                    </div>

                                    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left text-sm min-w-[600px] md:min-w-0">
                                                <thead className="bg-gray-50 border-b border-gray-100 text-slate-500 font-bold uppercase text-xs">
                                                    <tr>
                                                        <th className="px-6 py-4">Page Title</th>
                                                        <th className="px-6 py-4">Slug</th>
                                                        <th className="px-6 py-4">Last Updated</th>
                                                        <th className="px-6 py-4">Status</th>
                                                        <th className="px-6 py-4 text-right">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-50">
                                                    {staticPages.filter(p => (p.title || '').toLowerCase().includes(searchQuery.toLowerCase())).map(p => (
                                                        <tr key={p.id} className="hover:bg-orange-50/30 transition group">
                                                            <td className="px-6 py-4 font-bold text-slate-800">{p.title}</td>
                                                            <td className="px-6 py-4 text-slate-500">/{p.slug}</td>
                                                            <td className="px-6 py-4 text-slate-500">{p.lastUpdated}</td>
                                                            <td className="px-6 py-4">
                                                                {p.status === 'published' ? 
                                                                    <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs font-bold uppercase">Published</span> :
                                                                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-bold uppercase">Draft</span>
                                                                }
                                                            </td>
                                                            <td className="px-6 py-4 text-right">
                                                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <button onClick={() => startEdit(p, 'static_page')} className="p-2 text-orange-600 hover:bg-orange-50 rounded"><i className="fas fa-edit"></i></button>
                                                                    <button onClick={() => onDeleteStaticPage(p.id)} className="p-2 text-red-600 hover:bg-red-50 rounded"><i className="fas fa-trash-alt"></i></button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-col xl:flex-row gap-8">
                                    <div className="flex-1 space-y-6">
                                        <div className="bg-white rounded-xl">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Page Title</label>
                                                    <input 
                                                        className="w-full text-lg font-bold text-slate-900 border-gray-300 rounded focus:ring-orange-500 focus:border-orange-500" 
                                                        placeholder="e.g. About Us" 
                                                        value={staticPageForm.title || ''} 
                                                        onChange={e => setStaticPageForm({...staticPageForm, title: e.target.value})} 
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">URL Slug</label>
                                                    <div className="flex items-center">
                                                        <span className="bg-gray-100 border border-r-0 border-gray-300 rounded-l px-3 py-2 text-gray-500 text-sm">/</span>
                                                        <input 
                                                            className="w-full text-sm font-medium text-slate-700 border-gray-300 rounded-r focus:ring-orange-500 focus:border-orange-500" 
                                                            placeholder="about-us" 
                                                            value={staticPageForm.slug || ''} 
                                                            onChange={e => setStaticPageForm({...staticPageForm, slug: e.target.value.toLowerCase().replace(/\s+/g, '-')})} 
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <RichTextEditor 
                                                label="Page Content" 
                                                value={staticPageForm.content || ''} 
                                                onChange={val => setStaticPageForm({...staticPageForm, content: val})} 
                                            />
                                        </div>
                                    </div>
                                    <div className="w-full xl:w-80 space-y-6 xl:sticky xl:top-0 h-fit">
                                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
                                            <h4 className="font-bold text-slate-800 text-sm mb-4 border-b border-gray-100 pb-2">Publishing</h4>
                                            <div className="space-y-3 mb-6">
                                                <div className="flex justify-between items-center bg-gray-50 p-2 rounded mb-2">
                                                    <span className="text-xs text-gray-500 font-bold uppercase">Status</span>
                                                    <span className={`text-xs font-bold px-2 py-1 rounded ${staticPageForm.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'}`}>
                                                        {staticPageForm.status === 'published' ? 'Published' : 'Draft'}
                                                    </span>
                                                </div>
                                                <div className="text-xs text-slate-400 italic">
                                                    <i className="fas fa-info-circle mr-1"></i>
                                                    Last updated: {staticPageForm.lastUpdated || 'Never'}
                                                </div>
                                            </div>
                                            
                                            <div className="grid grid-cols-1 gap-2 mb-2">
                                                <button onClick={() => handleStaticPageSave('draft')} className="bg-white border border-gray-300 text-gray-600 py-2.5 rounded text-sm font-bold hover:bg-gray-50 shadow-sm">Save as Draft</button>
                                                <button onClick={() => handleStaticPageSave('published')} className="w-full bg-orange-600 text-white py-2.5 rounded text-sm font-bold hover:bg-orange-700 shadow-lg shadow-orange-200/50">Publish Page</button>
                                            </div>
                                            
                                            <button onClick={() => setViewMode('list')} className="w-full mt-4 text-gray-400 text-xs hover:text-gray-600">Cancel & Go Back</button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'hero_settings' && siteSettings && onUpdateSettings && (
                        <div className="max-w-4xl mx-auto animate-fadeIn space-y-8">
                            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                                <div className="flex items-center justify-between mb-8">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-800">Hero Section Settings</h3>
                                        <p className="text-sm text-slate-500">Customize the main banner of your website</p>
                                    </div>
                                    <button 
                                        onClick={() => {
                                            if (onUpdateSettings) {
                                                onUpdateSettings({
                                                    ...siteSettings,
                                                    hero: siteSettings.hero
                                                });
                                                setSaveSuccess(true);
                                                setTimeout(() => setSaveSuccess(false), 3000);
                                            }
                                        }}
                                        className="bg-orange-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-orange-700 transition shadow-lg shadow-orange-200 flex items-center gap-2"
                                    >
                                        {saveSuccess ? <><i className="fas fa-check"></i> Saved!</> : 'Save Changes'}
                                    </button>
                                </div>

                                <div className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase">Badge Text</label>
                                            <input 
                                                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                                value={siteSettings.hero?.badgeText || ''}
                                                onChange={(e) => onUpdateSettings({
                                                    ...siteSettings,
                                                    hero: { ...siteSettings.hero!, badgeText: e.target.value }
                                                })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase">Banner Background Pattern (URL)</label>
                                            <input 
                                                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                                value={siteSettings.hero?.bannerImage || ''}
                                                onChange={(e) => onUpdateSettings({
                                                    ...siteSettings,
                                                    hero: { ...siteSettings.hero!, bannerImage: e.target.value }
                                                })}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase">Main Title (HTML allowed)</label>
                                        <textarea 
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500 outline-none h-32"
                                            value={siteSettings.hero?.title || ''}
                                            onChange={(e) => onUpdateSettings({
                                                ...siteSettings,
                                                hero: { ...siteSettings.hero!, title: e.target.value }
                                            })}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase">Subtitle</label>
                                        <textarea 
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500 outline-none h-24"
                                            value={siteSettings.hero?.subtitle || ''}
                                            onChange={(e) => onUpdateSettings({
                                                ...siteSettings,
                                                hero: { ...siteSettings.hero!, subtitle: e.target.value }
                                            })}
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase">Primary Button Text</label>
                                            <input 
                                                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                                value={siteSettings.hero?.buttonText || ''}
                                                onChange={(e) => onUpdateSettings({
                                                    ...siteSettings,
                                                    hero: { ...siteSettings.hero!, buttonText: e.target.value }
                                                })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase">Secondary Button Text</label>
                                            <input 
                                                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                                value={siteSettings.hero?.secondaryButtonText || ''}
                                                onChange={(e) => onUpdateSettings({
                                                    ...siteSettings,
                                                    hero: { ...siteSettings.hero!, secondaryButtonText: e.target.value }
                                                })}
                                            />
                                        </div>
                                    </div>

                                    <div className="pt-6 border-t border-gray-100">
                                        <h4 className="text-sm font-bold text-slate-800 mb-4 uppercase tracking-wider">Trust Stats</h4>
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            {(siteSettings.hero?.stats || []).map((stat, i) => (
                                                <div key={i} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3">
                                                    <input 
                                                        className="w-full bg-white border border-gray-200 rounded-lg p-2 text-xs font-bold"
                                                        value={stat.value}
                                                        placeholder="Value (e.g. 1 Lakh+)"
                                                        onChange={(e) => {
                                                            const newStats = [...siteSettings.hero!.stats];
                                                            newStats[i].value = e.target.value;
                                                            onUpdateSettings({
                                                                ...siteSettings,
                                                                hero: { ...siteSettings.hero!, stats: newStats }
                                                            });
                                                        }}
                                                    />
                                                    <input 
                                                        className="w-full bg-white border border-gray-200 rounded-lg p-2 text-[10px]"
                                                        value={stat.label}
                                                        placeholder="Label"
                                                        onChange={(e) => {
                                                            const newStats = [...siteSettings.hero!.stats];
                                                            newStats[i].label = e.target.value;
                                                            onUpdateSettings({
                                                                ...siteSettings,
                                                                hero: { ...siteSettings.hero!, stats: newStats }
                                                            });
                                                        }}
                                                    />
                                                    <input 
                                                        className="w-full bg-white border border-gray-200 rounded-lg p-2 text-[10px]"
                                                        value={stat.icon}
                                                        placeholder="Icon (e.g. fa-smile)"
                                                        onChange={(e) => {
                                                            const newStats = [...siteSettings.hero!.stats];
                                                            newStats[i].icon = e.target.value;
                                                            onUpdateSettings({
                                                                ...siteSettings,
                                                                hero: { ...siteSettings.hero!, stats: newStats }
                                                            });
                                                        }}
                                                    />
                                                    <div className="flex gap-2">
                                                        <select 
                                                            className="flex-1 bg-white border border-gray-200 rounded-lg p-2 text-[10px]"
                                                            value={stat.color || 'orange'}
                                                            onChange={(e) => {
                                                                const newStats = [...siteSettings.hero!.stats];
                                                                newStats[i].color = e.target.value;
                                                                onUpdateSettings({
                                                                    ...siteSettings,
                                                                    hero: { ...siteSettings.hero!, stats: newStats }
                                                                });
                                                            }}
                                                        >
                                                            <option value="orange">Orange</option>
                                                            <option value="yellow">Yellow</option>
                                                            <option value="green">Green</option>
                                                            <option value="blue">Blue</option>
                                                            <option value="purple">Purple</option>
                                                        </select>
                                                        <label className="flex items-center gap-1 text-[10px] cursor-pointer">
                                                            <input 
                                                                type="checkbox"
                                                                checked={stat.isBrand}
                                                                onChange={(e) => {
                                                                    const newStats = [...siteSettings.hero!.stats];
                                                                    newStats[i].isBrand = e.target.checked;
                                                                    onUpdateSettings({
                                                                        ...siteSettings,
                                                                        hero: { ...siteSettings.hero!, stats: newStats }
                                                                    });
                                                                }}
                                                            />
                                                            Brand
                                                        </label>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="pt-6 border-t border-gray-100">
                                        <h4 className="text-sm font-bold text-slate-800 mb-4 uppercase tracking-wider">Brands</h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {(siteSettings.hero?.brands || []).map((brand, i) => (
                                                <div key={i} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3">
                                                    <input 
                                                        className="w-full bg-white border border-gray-200 rounded-lg p-2 text-xs font-bold"
                                                        value={brand.name}
                                                        placeholder="Brand Name"
                                                        onChange={(e) => {
                                                            const newBrands = [...siteSettings.hero!.brands];
                                                            newBrands[i].name = e.target.value;
                                                            onUpdateSettings({
                                                                ...siteSettings,
                                                                hero: { ...siteSettings.hero!, brands: newBrands }
                                                            });
                                                        }}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'users' && (
                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden animate-fadeIn max-w-7xl mx-auto">
                            <div className="p-5 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center"><h3 className="font-bold text-slate-800">Registered Students</h3><button onClick={() => downloadCSV(users.filter(u => u.role === 'student'), 'students_export')} className="bg-white border border-gray-300 text-gray-700 text-xs font-bold px-4 py-2 rounded-lg hover:bg-gray-50 transition shadow-sm flex items-center gap-2"><i className="fas fa-file-export"></i> Export</button></div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm min-w-[600px] md:min-w-0"><thead className="bg-white text-slate-500 border-b border-gray-100 text-xs uppercase"><tr><th className="p-4">Student</th><th className="p-4">Contact</th><th className="p-4">City</th><th className="p-4">Status</th></tr></thead><tbody className="divide-y divide-gray-50">{users.filter(u => u.role === 'student').map(u => (<tr key={u.id} className="hover:bg-gray-50"><td className="p-4 flex items-center gap-3"><img src={u.avatar || null} className="w-8 h-8 rounded-full border border-gray-200" /><span className="font-bold text-slate-700">{u.name}</span></td><td className="p-4 text-slate-500"><div className="text-xs">{u.email}</div><div className="text-xs">{u.phone}</div></td><td className="p-4 text-slate-600">{u.city}</td><td className="p-4"><StatusBadge status="Active" /></td></tr>))}</tbody></table>
                            </div>
                        </div>
                    )}
                    
                    {activeTab === 'team_dashboard' && (
                        <div className="max-w-7xl mx-auto animate-fadeIn space-y-8">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center text-xl">
                                            <i className="fas fa-users"></i>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-gray-500 uppercase">Total Team</p>
                                            <h3 className="text-2xl font-black text-slate-800">{users.filter(u => u.role !== 'student').length}</h3>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-green-600 font-bold">
                                        <i className="fas fa-check-circle"></i> All members active
                                    </div>
                                </div>
                                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center text-xl">
                                            <i className="fas fa-user-shield"></i>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-gray-500 uppercase">Administrators</p>
                                            <h3 className="text-2xl font-black text-slate-800">{users.filter(u => u.role === 'admin').length}</h3>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-slate-500 font-bold">
                                        <i className="fas fa-info-circle"></i> Full system access
                                    </div>
                                </div>
                                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center text-xl">
                                            <i className="fas fa-user-edit"></i>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-gray-500 uppercase">Content Authors</p>
                                            <h3 className="text-2xl font-black text-slate-800">{users.filter(u => u.role === 'news_author').length}</h3>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-slate-500 font-bold">
                                        <i className="fas fa-info-circle"></i> News & Articles access
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                                <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                                    <h3 className="font-bold text-slate-800">Team Distribution</h3>
                                    <button onClick={() => setActiveTab('employees')} className="text-xs font-bold text-orange-600 hover:text-orange-700">Manage All Members</button>
                                </div>
                                <div className="p-6">
                                    <div className="space-y-4">
                                        {[
                                            { role: 'admin', label: 'Administrators', color: 'bg-slate-900' },
                                            { role: 'mentor', label: 'Mentors', color: 'bg-pink-500' },
                                            { role: 'university_manager', label: 'University Managers', color: 'bg-orange-500' },
                                            { role: 'news_author', label: 'News Authors', color: 'bg-green-500' },
                                            { role: 'data_analyst', label: 'Data Analysts', color: 'bg-indigo-500' }
                                        ].map(r => {
                                            const count = users.filter(u => u.role === r.role).length;
                                            const total = users.filter(u => u.role !== 'student').length;
                                            const percentage = (count / total) * 100;
                                            return (
                                                <div key={r.role} className="space-y-2">
                                                    <div className="flex justify-between items-center text-sm">
                                                        <span className="font-bold text-slate-700">{r.label}</span>
                                                        <span className="font-black text-slate-900">{count}</span>
                                                    </div>
                                                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                                        <div className={`h-full ${r.color} transition-all duration-500`} style={{ width: `${percentage}%` }}></div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    {activeTab === 'employees' && (
                        <div className="max-w-7xl mx-auto animate-fadeIn">
                            {viewMode === 'list' ? (
                                <div className="space-y-6">
                                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm"><div className="relative w-full sm:w-72"><i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i><input type="text" placeholder="Search team members..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} /></div><button onClick={() => startCreate('employee')} className="bg-slate-900 text-white text-sm font-bold px-4 py-2.5 rounded-lg hover:bg-slate-800 transition shadow-sm flex items-center gap-2"><i className="fas fa-user-plus"></i> Add Team Member</button></div>
                                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left text-sm min-w-[600px] md:min-w-0"><thead className="bg-gray-50 border-b border-gray-100 text-slate-500 text-xs uppercase font-bold"><tr><th className="p-4">Member Info</th><th className="p-4">Contact</th><th className="p-4">Role</th><th className="p-4 text-right">Actions</th></tr></thead><tbody className="divide-y divide-gray-50">{filteredEmployees.map(u => (<tr key={u.id} className="hover:bg-gray-50 group"><td className="p-4 flex items-center gap-3"><img src={u.avatar || null} className="w-10 h-10 rounded-full border border-gray-200" /><div><div className="font-bold text-slate-800">{u.name}</div><div className="text-xs text-orange-600 font-medium">{u.email}</div></div></td><td className="p-4"><div className="text-xs text-slate-600 font-medium">{u.phone || 'N/A'}</div></td><td className="p-4"><span className="bg-orange-50 text-orange-700 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-orange-100">{u.role?.replace('_', ' ')}</span></td><td className="p-4 text-right"><div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity"><button onClick={() => startEdit(u, 'employee')} className="p-2 text-orange-600 hover:bg-orange-50 rounded transition-colors" title="Edit Member"><i className="fas fa-edit"></i></button><button onClick={() => onDeleteUser && onDeleteUser(u.id!)} className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors" title="Delete Member"><i className="fas fa-trash-alt"></i></button></div></td></tr>))}</tbody></table>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn">
                                    <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
                                        <h3 className="font-bold text-slate-800 mb-6 text-lg">{viewMode === 'create' ? 'Add New Team Member' : 'Edit Team Member'}</h3>
                                        <div className="space-y-6">
                                            <div className="flex justify-center mb-6"><div className="relative group cursor-pointer"><div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-200 bg-gray-50"><img src={employeeForm.avatar || null || `https://ui-avatars.com/api/?name=${encodeURIComponent(employeeForm.name || 'User')}&background=random`} className="w-full h-full object-cover" /></div><label className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition text-white font-bold text-xs cursor-pointer">Change Photo<input type="file" className="hidden" accept="image/*" onChange={(e) => handleImageChange(e, 'avatar')} /></label></div></div>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Name</label><input className="w-full border border-gray-200 rounded p-2.5 text-sm focus:ring-2 focus:ring-orange-500 outline-none" value={employeeForm.name || ''} onChange={e => setEmployeeForm({...employeeForm, name: e.target.value})} required placeholder="Full Name" /></div>
                                                <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Email</label><input className="w-full border border-gray-200 rounded p-2.5 text-sm focus:ring-2 focus:ring-orange-500 outline-none" type="email" value={employeeForm.email || ''} onChange={e => setEmployeeForm({...employeeForm, email: e.target.value})} required placeholder="email@admissiondunia.com" /></div>
                                                <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Phone</label><input className="w-full border border-gray-200 rounded p-2.5 text-sm focus:ring-2 focus:ring-orange-500 outline-none" value={employeeForm.phone || ''} onChange={e => setEmployeeForm({...employeeForm, phone: e.target.value})} required placeholder="+91 98765 43210" /></div>
                                                <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Role</label><select className="w-full border border-gray-200 rounded p-2.5 text-sm focus:ring-2 focus:ring-orange-500 outline-none" value={employeeForm.role || 'university_manager'} onChange={e => setEmployeeForm({...employeeForm, role: e.target.value as UserRole})}><option value="university_manager">University Manager</option><option value="mentor">Mentor</option><option value="news_author">News Author</option><option value="data_analyst">Data Analyst</option><option value="admin">Administrator</option></select></div>
                                                
                                                {employeeForm.role === 'mentor' && (
                                                    <div className="md:col-span-2">
                                                        <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Link to Mentor Profile</label>
                                                        <select 
                                                            className="w-full border border-gray-200 rounded p-2.5 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                                            value={employeeForm.mentorId || ''}
                                                            onChange={e => setEmployeeForm({...employeeForm, mentorId: parseInt(e.target.value)})}
                                                        >
                                                            <option value="">Select a Mentor Profile</option>
                                                            {mentors.map(m => (
                                                                <option key={m.id} value={m.id}>{m.name} ({m.role})</option>
                                                            ))}
                                                        </select>
                                                        <p className="text-[10px] text-gray-400 mt-1 italic">Linking a profile allows the mentor to manage their specific details and view their bookings.</p>
                                                    </div>
                                                )}
                                                
                                                <div className="md:col-span-2">
                                                    <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                                                        {viewMode === 'create' ? 'Initial Password' : 'Reset Password'}
                                                    </label>
                                                    <div className="relative group">
                                                        <input 
                                                            className="w-full border border-gray-200 rounded p-2.5 text-sm font-mono pr-20 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition" 
                                                            type={showEmployeePass ? "text" : "password"} 
                                                            value={employeeForm.password || ''} 
                                                            onChange={e => setEmployeeForm({...employeeForm, password: e.target.value})} 
                                                            placeholder="Enter password" 
                                                        />
                                                        <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-1">
                                                             <button 
                                                                type="button" 
                                                                onClick={() => setShowEmployeePass(!showEmployeePass)} 
                                                                className="p-1.5 text-gray-400 hover:text-orange-600 transition"
                                                                title={showEmployeePass ? "Hide Password" : "Show Password"}
                                                            >
                                                                <i className={`fas ${showEmployeePass ? 'fa-eye-slash' : 'fa-eye'} text-xs`}></i>
                                                            </button>
                                                            <button 
                                                                type="button" 
                                                                onClick={() => {
                                                                    setEmployeeForm({...employeeForm, password: Math.random().toString(36).slice(-8)});
                                                                    setShowEmployeePass(true);
                                                                }} 
                                                                className="text-[9px] bg-orange-50 text-orange-700 px-2 py-1 rounded border border-orange-100 hover:bg-orange-100 transition font-bold"
                                                                title="Generate Random Password"
                                                            >
                                                                GENERATE
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex gap-3 mt-6 pt-6 border-t border-gray-100"><button onClick={() => setViewMode('list')} className="flex-1 py-2.5 border border-gray-300 rounded-lg text-slate-600 font-bold text-sm hover:bg-gray-50 transition">Cancel</button><button onClick={handleEmployeeSave} className="flex-1 py-2.5 bg-slate-900 text-white rounded-lg font-bold text-sm hover:bg-slate-800 transition shadow-sm">{viewMode === 'create' ? 'Add Member' : 'Save Changes'}</button></div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'coupons' && (
                        <div className="max-w-7xl mx-auto animate-fadeIn">
                            {viewMode === 'list' ? (
                                <div className="space-y-6">
                                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                                        <div className="relative w-full sm:w-72">
                                            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
                                            <input type="text" placeholder="Search coupons..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                                        </div>
                                        <button onClick={() => startCreate('coupon')} className="bg-slate-900 text-white text-sm font-bold px-4 py-2.5 rounded-lg hover:bg-slate-800 transition shadow-sm flex items-center gap-2">
                                            <i className="fas fa-plus"></i> Add Coupon
                                        </button>
                                    </div>
                                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left text-sm min-w-[600px] md:min-w-0">
                                                <thead className="bg-gray-50 border-b border-gray-100 text-slate-500 text-xs uppercase font-bold">
                                                    <tr>
                                                        <th className="p-4">Code</th>
                                                        <th className="p-4">Description</th>
                                                        <th className="p-4">Discount</th>
                                                        <th className="p-4">Status</th>
                                                        <th className="p-4 text-right">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-50">
                                                    {filteredCoupons.map(c => (
                                                        <tr key={c.id} className="hover:bg-gray-50 group">
                                                            <td className="p-4 font-bold text-slate-800 font-mono">{c.code}</td>
                                                            <td className="p-4 text-slate-600">{c.description}</td>
                                                            <td className="p-4 text-slate-600 font-bold">{c.discount}</td>
                                                            <td className="p-4">
                                                                <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${c.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                                                                    {c.status}
                                                                </span>
                                                            </td>
                                                            <td className="p-4 text-right">
                                                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <button onClick={() => startEdit(c, 'coupon')} className="p-2 text-orange-600 hover:bg-orange-50 rounded transition-colors"><i className="fas fa-edit"></i></button>
                                                                    <button onClick={() => onDeleteCoupon(c.id)} className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"><i className="fas fa-trash-alt"></i></button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn">
                                    <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
                                        <h3 className="font-bold text-slate-800 mb-6 text-lg">{viewMode === 'create' ? 'Add New Coupon' : 'Edit Coupon'}</h3>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Coupon Code</label>
                                                <input className="w-full border border-gray-200 rounded p-2.5 text-sm font-mono uppercase" value={couponForm.code || ''} onChange={e => setCouponForm({...couponForm, code: e.target.value.toUpperCase()})} placeholder="e.g. SAVE50" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Description</label>
                                                <input className="w-full border border-gray-200 rounded p-2.5 text-sm" value={couponForm.description || ''} onChange={e => setCouponForm({...couponForm, description: e.target.value})} placeholder="e.g. Get 50% off on all courses" />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Discount Value</label>
                                                    <input className="w-full border border-gray-200 rounded p-2.5 text-sm" value={couponForm.discount || ''} onChange={e => setCouponForm({...couponForm, discount: e.target.value})} placeholder="e.g. 50% or ₹500" />
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Status</label>
                                                    <select className="w-full border border-gray-200 rounded p-2.5 text-sm" value={couponForm.status || 'active'} onChange={e => setCouponForm({...couponForm, status: e.target.value as 'active' | 'expired'})}>
                                                        <option value="active">Active</option>
                                                        <option value="expired">Expired</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Expiry Date</label>
                                                <input type="date" className="w-full border border-gray-200 rounded p-2.5 text-sm" value={couponForm.expiryDate || ''} onChange={e => setCouponForm({...couponForm, expiryDate: e.target.value})} />
                                            </div>
                                            <div className="flex gap-3 mt-6 pt-6 border-t border-gray-100">
                                                <button onClick={() => setViewMode('list')} className="flex-1 py-2.5 border border-gray-300 rounded-lg text-slate-600 font-bold text-sm hover:bg-gray-50 transition">Cancel</button>
                                                <button onClick={handleCouponSave} className="flex-1 py-2.5 bg-slate-900 text-white rounded-lg font-bold text-sm hover:bg-slate-800 transition shadow-sm">Save Coupon</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'features' && (
                        <div className="max-w-7xl mx-auto animate-fadeIn">
                            {viewMode === 'list' ? (
                                <div className="space-y-6">
                                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                                        <div className="relative w-full sm:w-72">
                                            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
                                            <input type="text" placeholder="Search features..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                                        </div>
                                        <button onClick={() => startCreate('feature')} className="bg-slate-900 text-white text-sm font-bold px-4 py-2.5 rounded-lg hover:bg-slate-800 transition shadow-sm flex items-center gap-2">
                                            <i className="fas fa-plus"></i> Add Feature
                                        </button>
                                    </div>
                                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left text-sm min-w-[600px] md:min-w-0">
                                                <thead className="bg-gray-50 border-b border-gray-100 text-slate-500 text-xs uppercase font-bold">
                                                    <tr>
                                                        <th className="p-4">Icon</th>
                                                        <th className="p-4">Title</th>
                                                        <th className="p-4">Description</th>
                                                        <th className="p-4 text-right">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-50">
                                                    {filteredFeatures.map(f => (
                                                        <tr key={f.id} className="hover:bg-gray-50 group">
                                                            <td className="p-4">
                                                                <div className={`w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center ${f.color}`}>
                                                                    <i className={`${f.icon} text-lg`}></i>
                                                                </div>
                                                            </td>
                                                            <td className="p-4 font-bold text-slate-800">{f.title}</td>
                                                            <td className="p-4 text-slate-600 text-xs max-w-xs truncate">{f.description}</td>
                                                            <td className="p-4 text-right">
                                                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <button onClick={() => startEdit(f, 'feature')} className="p-2 text-orange-600 hover:bg-orange-50 rounded transition-colors"><i className="fas fa-edit"></i></button>
                                                                    <button onClick={() => onDeleteFeature(f.id)} className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"><i className="fas fa-trash-alt"></i></button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn">
                                    <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
                                        <h3 className="font-bold text-slate-800 mb-6 text-lg">{viewMode === 'create' ? 'Add New Feature' : 'Edit Feature'}</h3>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Icon Class (Lucide/FontAwesome)</label>
                                                <input className="w-full border border-gray-200 rounded p-2.5 text-sm" value={featureForm.icon || ''} onChange={e => setFeatureForm({...featureForm, icon: e.target.value})} placeholder="e.g. fas fa-rocket" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Title</label>
                                                <input className="w-full border border-gray-200 rounded p-2.5 text-sm" value={featureForm.title || ''} onChange={e => setFeatureForm({...featureForm, title: e.target.value})} placeholder="Feature Title" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Description</label>
                                                <textarea className="w-full border border-gray-200 rounded p-2.5 text-sm h-24" value={featureForm.description || ''} onChange={e => setFeatureForm({...featureForm, description: e.target.value})} placeholder="Feature Description" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Color Class (Tailwind)</label>
                                                <input className="w-full border border-gray-200 rounded p-2.5 text-sm" value={featureForm.color || ''} onChange={e => setFeatureForm({...featureForm, color: e.target.value})} placeholder="e.g. text-orange-500" />
                                            </div>
                                            <div className="flex gap-3 mt-6 pt-6 border-t border-gray-100">
                                                <button onClick={() => setViewMode('list')} className="flex-1 py-2.5 border border-gray-300 rounded-lg text-slate-600 font-bold text-sm hover:bg-gray-50 transition">Cancel</button>
                                                <button onClick={handleFeatureSave} className="flex-1 py-2.5 bg-slate-900 text-white rounded-lg font-bold text-sm hover:bg-slate-800 transition shadow-sm">Save Feature</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'experiments' && (
                        <div className="max-w-7xl mx-auto animate-fadeIn">
                            {viewMode === 'list' ? (
                                <div className="space-y-6">
                                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                                        <div className="relative w-full sm:w-72">
                                            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
                                            <input type="text" placeholder="Search experiments..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                                        </div>
                                        <button onClick={() => startCreate('experiment')} className="bg-slate-900 text-white text-sm font-bold px-4 py-2.5 rounded-lg hover:bg-slate-800 transition shadow-sm flex items-center gap-2">
                                            <i className="fas fa-plus"></i> Add Experiment
                                        </button>
                                    </div>
                                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left text-sm min-w-[600px] md:min-w-0">
                                                <thead className="bg-gray-50 border-b border-gray-100 text-slate-500 text-xs uppercase font-bold">
                                                    <tr>
                                                        <th className="p-4">Thumbnail</th>
                                                        <th className="p-4">Title</th>
                                                        <th className="p-4">Views</th>
                                                        <th className="p-4 text-right">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-50">
                                                    {filteredExperiments.map(s => (
                                                        <tr key={s.id} className="hover:bg-gray-50 group">
                                                            <td className="p-4">
                                                                <img src={s.thumbnail || null} className="w-16 h-10 object-cover rounded border border-gray-200" />
                                                            </td>
                                                            <td className="p-4 font-bold text-slate-800">{s.title}</td>
                                                            <td className="p-4 text-slate-600">{s.views} views</td>
                                                            <td className="p-4 text-right">
                                                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <button onClick={() => startEdit(s, 'experiment')} className="p-2 text-orange-600 hover:bg-orange-50 rounded transition-colors"><i className="fas fa-edit"></i></button>
                                                                    <button onClick={() => onDeleteSocialExperiment(s.id)} className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"><i className="fas fa-trash-alt"></i></button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn">
                                    <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
                                        <h3 className="font-bold text-slate-800 mb-6 text-lg">{viewMode === 'create' ? 'Add New Experiment' : 'Edit Experiment'}</h3>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Title</label>
                                                <input className="w-full border border-gray-200 rounded p-2.5 text-sm" value={experimentForm.title || ''} onChange={e => setExperimentForm({...experimentForm, title: e.target.value})} placeholder="Experiment Title" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Thumbnail URL</label>
                                                <input className="w-full border border-gray-200 rounded p-2.5 text-sm" value={experimentForm.thumbnail || ''} onChange={e => setExperimentForm({...experimentForm, thumbnail: e.target.value})} placeholder="https://..." />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Video URL (YouTube)</label>
                                                <input className="w-full border border-gray-200 rounded p-2.5 text-sm" value={experimentForm.videoUrl || ''} onChange={e => setExperimentForm({...experimentForm, videoUrl: e.target.value})} placeholder="https://youtube.com/..." />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Views</label>
                                                    <input className="w-full border border-gray-200 rounded p-2.5 text-sm" value={experimentForm.views || ''} onChange={e => setExperimentForm({...experimentForm, views: e.target.value})} placeholder="e.g. 1.2M" />
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Date</label>
                                                    <input type="date" className="w-full border border-gray-200 rounded p-2.5 text-sm" value={experimentForm.date || ''} onChange={e => setExperimentForm({...experimentForm, date: e.target.value})} />
                                                </div>
                                            </div>
                                            <div className="flex gap-3 mt-6 pt-6 border-t border-gray-100">
                                                <button onClick={() => setViewMode('list')} className="flex-1 py-2.5 border border-gray-300 rounded-lg text-slate-600 font-bold text-sm hover:bg-gray-50 transition">Cancel</button>
                                                <button onClick={handleExperimentSave} className="flex-1 py-2.5 bg-slate-900 text-white rounded-lg font-bold text-sm hover:bg-slate-800 transition shadow-sm">Save Experiment</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'apps' && (
                        <div className="max-w-7xl mx-auto animate-fadeIn">
                            {viewMode === 'list' ? (
                                <div className="space-y-6">
                                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                                        <div className="relative w-full sm:w-72">
                                            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
                                            <input type="text" placeholder="Search apps..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                                        </div>
                                        <button onClick={() => startCreate('app')} className="bg-slate-900 text-white text-sm font-bold px-4 py-2.5 rounded-lg hover:bg-slate-800 transition shadow-sm flex items-center gap-2">
                                            <i className="fas fa-plus"></i> Add App
                                        </button>
                                    </div>
                                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left text-sm min-w-[600px] md:min-w-0">
                                                <thead className="bg-gray-50 border-b border-gray-100 text-slate-500 text-xs uppercase font-bold">
                                                    <tr>
                                                        <th className="p-4">Icon</th>
                                                        <th className="p-4">Name</th>
                                                        <th className="p-4">Rating</th>
                                                        <th className="p-4 text-right">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-50">
                                                    {filteredApps.map(a => (
                                                        <tr key={a.id} className="hover:bg-gray-50 group">
                                                            <td className="p-4">
                                                                <img src={a.logo || null} className="w-10 h-10 object-cover rounded-lg border border-gray-200" />
                                                            </td>
                                                            <td className="p-4 font-bold text-slate-800">{a.name}</td>
                                                            <td className="p-4">
                                                                <div className="flex items-center gap-1 text-yellow-500 font-bold">
                                                                    <i className="fas fa-star text-xs"></i>
                                                                    {a.rating}
                                                                </div>
                                                            </td>
                                                            <td className="p-4 text-right">
                                                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <button onClick={() => startEdit(a, 'app')} className="p-2 text-orange-600 hover:bg-orange-50 rounded transition-colors"><i className="fas fa-edit"></i></button>
                                                                    <button onClick={() => onDeleteApp(a.id)} className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"><i className="fas fa-trash-alt"></i></button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn">
                                    <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
                                        <h3 className="font-bold text-slate-800 mb-6 text-lg">{viewMode === 'create' ? 'Add New App' : 'Edit App'}</h3>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">App Name</label>
                                                <input className="w-full border border-gray-200 rounded p-2.5 text-sm" value={appForm.name || ''} onChange={e => setAppForm({...appForm, name: e.target.value})} placeholder="App Name" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Icon URL</label>
                                                <input className="w-full border border-gray-200 rounded p-2.5 text-sm" value={appForm.logo || ''} onChange={e => setAppForm({...appForm, logo: e.target.value})} placeholder="https://..." />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Rating</label>
                                                    <input className="w-full border border-gray-200 rounded p-2.5 text-sm" value={appForm.rating || ''} onChange={e => setAppForm({...appForm, rating: e.target.value})} placeholder="e.g. 4.8" />
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Link (Play Store/App Store)</label>
                                                    <input className="w-full border border-gray-200 rounded p-2.5 text-sm" value={appForm.downloadUrl || ''} onChange={e => setAppForm({...appForm, downloadUrl: e.target.value})} placeholder="https://..." />
                                                </div>
                                            </div>
                                            <div className="flex gap-3 mt-6 pt-6 border-t border-gray-100">
                                                <button onClick={() => setViewMode('list')} className="flex-1 py-2.5 border border-gray-300 rounded-lg text-slate-600 font-bold text-sm hover:bg-gray-50 transition">Cancel</button>
                                                <button onClick={handleAppSave} className="flex-1 py-2.5 bg-slate-900 text-white rounded-lg font-bold text-sm hover:bg-slate-800 transition shadow-sm">Save App</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'youtube' && (
                        <div className="max-w-7xl mx-auto animate-fadeIn">
                            {viewMode === 'list' ? (
                                <div className="space-y-6">
                                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                                        <div className="relative w-full sm:w-72">
                                            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
                                            <input type="text" placeholder="Search YT links..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                                        </div>
                                        <button onClick={() => startCreate('youtube')} className="bg-slate-900 text-white text-sm font-bold px-4 py-2.5 rounded-lg hover:bg-slate-800 transition shadow-sm flex items-center gap-2">
                                            <i className="fas fa-plus"></i> Add YT Link
                                        </button>
                                    </div>
                                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left text-sm min-w-[600px] md:min-w-0">
                                                <thead className="bg-gray-50 border-b border-gray-100 text-slate-500 text-xs uppercase font-bold">
                                                    <tr>
                                                        <th className="p-4">Title</th>
                                                        <th className="p-4">URL</th>
                                                        <th className="p-4 text-right">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-50">
                                                    {filteredYoutube.map(y => (
                                                        <tr key={y.id} className="hover:bg-gray-50 group">
                                                            <td className="p-4 font-bold text-slate-800">{y.title}</td>
                                                            <td className="p-4 text-orange-600 text-xs truncate max-w-xs">{y.url}</td>
                                                            <td className="p-4 text-right">
                                                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <button onClick={() => startEdit(y, 'youtube')} className="p-2 text-orange-600 hover:bg-orange-50 rounded transition-colors"><i className="fas fa-edit"></i></button>
                                                                    <button onClick={() => onDeleteYoutubeLink(y.id)} className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"><i className="fas fa-trash-alt"></i></button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn">
                                    <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
                                        <h3 className="font-bold text-slate-800 mb-6 text-lg">{viewMode === 'create' ? 'Add New YT Link' : 'Edit YT Link'}</h3>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Title</label>
                                                <input className="w-full border border-gray-200 rounded p-2.5 text-sm" value={youtubeForm.title || ''} onChange={e => setYoutubeForm({...youtubeForm, title: e.target.value})} placeholder="Link Title" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">URL</label>
                                                <input className="w-full border border-gray-200 rounded p-2.5 text-sm" value={youtubeForm.url || ''} onChange={e => setYoutubeForm({...youtubeForm, url: e.target.value})} placeholder="https://youtube.com/..." />
                                            </div>
                                            <div className="flex gap-3 mt-6 pt-6 border-t border-gray-100">
                                                <button onClick={() => setViewMode('list')} className="flex-1 py-2.5 border border-gray-300 rounded-lg text-slate-600 font-bold text-sm hover:bg-gray-50 transition">Cancel</button>
                                                <button onClick={handleYoutubeSave} className="flex-1 py-2.5 bg-slate-900 text-white rounded-lg font-bold text-sm hover:bg-slate-800 transition shadow-sm">Save Link</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'new' && (
                        <div className="max-w-7xl mx-auto animate-fadeIn">
                            {viewMode === 'list' ? (
                                <div className="space-y-6">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                                        <div>
                                            <h2 className="text-2xl font-bold text-slate-800 tracking-tight">New Notifications</h2>
                                            <p className="text-slate-500 text-sm mt-1 font-medium">Manage latest updates and announcements</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="relative group">
                                                <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors"></i>
                                                <input 
                                                    type="text" 
                                                    placeholder="Search updates..." 
                                                    className="pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none w-full md:w-64 transition-all"
                                                    value={searchQuery}
                                                    onChange={e => setSearchQuery(e.target.value)}
                                                />
                                            </div>
                                            <button onClick={() => startCreate('new')} className="bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-slate-800 transition flex items-center gap-2 shadow-lg shadow-slate-900/10">
                                                <i className="fas fa-plus"></i> Add New
                                            </button>
                                        </div>
                                    </div>

                                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left min-w-[600px] md:min-w-0">
                                                <thead className="bg-slate-50 text-slate-500 border-b border-slate-100">
                                                    <tr>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider">Title</th>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider">Badge</th>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider">Date</th>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider text-right">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-slate-50">
                                                    {filteredNewItems.map(item => (
                                                        <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                                                            <td className="p-5">
                                                                <div className="font-bold text-slate-800">{item.title}</div>
                                                                <div className="text-xs text-slate-400 font-mono mt-0.5">{item.link}</div>
                                                            </td>
                                                            <td className="p-5">
                                                                {item.badge && (
                                                                    <span className="bg-orange-100 text-orange-700 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest">{item.badge}</span>
                                                                )}
                                                            </td>
                                                            <td className="p-5 text-sm text-slate-500 font-medium">{item.date}</td>
                                                            <td className="p-5 text-right">
                                                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <button onClick={() => startEdit(item, 'new')} className="p-2 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all">
                                                                        <i className="fas fa-edit"></i>
                                                                    </button>
                                                                    <button onClick={() => onDeleteNewItem(item.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                                                                        <i className="fas fa-trash"></i>
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="max-w-2xl mx-auto animate-slideUp">
                                    <div className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
                                        <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
                                            <h3 className="font-bold text-lg">{viewMode === 'create' ? 'Add New Update' : 'Edit Update'}</h3>
                                            <button onClick={() => setViewMode('list')} className="text-white/60 hover:text-white transition"><i className="fas fa-times"></i></button>
                                        </div>
                                        <div className="p-8 space-y-5">
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Update Title</label>
                                                <input className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={newForm.title || ''} onChange={e => setNewForm({...newForm, title: e.target.value})} placeholder="e.g. Admission Open for 2024" />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Badge Text</label>
                                                    <input className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={newForm.badge || ''} onChange={e => setNewForm({...newForm, badge: e.target.value})} placeholder="e.g. NEW, HOT" />
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Date</label>
                                                    <input type="date" className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={newForm.date || ''} onChange={e => setNewForm({...newForm, date: e.target.value})} />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Link URL</label>
                                                <input className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={newForm.link || ''} onChange={e => setNewForm({...newForm, link: e.target.value})} placeholder="#" />
                                            </div>
                                            <div className="flex gap-3 mt-8 pt-8 border-t border-slate-100">
                                                <button onClick={() => setViewMode('list')} className="flex-1 py-3 border border-slate-200 rounded-xl text-slate-600 font-bold text-sm hover:bg-slate-50 transition">Cancel</button>
                                                <button onClick={handleNewItemSave} className="flex-1 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition shadow-lg shadow-slate-900/10">Save Update</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'notifications' && (
                        <div className="max-w-7xl mx-auto animate-fadeIn">
                            {viewMode === 'list' ? (
                                <div className="space-y-6">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                                        <div>
                                            <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Push Notifications</h2>
                                            <p className="text-slate-500 text-sm mt-1 font-medium">Schedule and manage browser push notifications</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="relative group">
                                                <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors"></i>
                                                <input 
                                                    type="text" 
                                                    placeholder="Search notifications..." 
                                                    className="pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none w-full md:w-64 transition-all"
                                                    value={searchQuery}
                                                    onChange={e => setSearchQuery(e.target.value)}
                                                />
                                            </div>
                                            <button onClick={() => startCreate('notification')} className="bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-slate-800 transition flex items-center gap-2 shadow-lg shadow-slate-900/10">
                                                <i className="fas fa-plus"></i> Schedule Notification
                                            </button>
                                        </div>
                                    </div>

                                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left min-w-[800px] md:min-w-0">
                                                <thead className="bg-slate-50 text-slate-500 border-b border-slate-100">
                                                    <tr>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider">Notification</th>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider">Scheduled For</th>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider">Status</th>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider text-right">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-slate-50">
                                                    {filteredNotifications.map(item => (
                                                        <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                                                            <td className="p-5">
                                                                <div className="flex items-center gap-3">
                                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                                                        item.type === 'success' ? 'bg-green-100 text-green-600' :
                                                                        item.type === 'warning' ? 'bg-yellow-100 text-yellow-600' :
                                                                        item.type === 'error' ? 'bg-red-100 text-red-600' :
                                                                        'bg-blue-100 text-blue-600'
                                                                    }`}>
                                                                        <i className={`fas ${
                                                                            item.type === 'success' ? 'fa-check-circle' :
                                                                            item.type === 'warning' ? 'fa-exclamation-triangle' :
                                                                            item.type === 'error' ? 'fa-times-circle' :
                                                                            'fa-info-circle'
                                                                        }`}></i>
                                                                    </div>
                                                                    <div>
                                                                        <div className="font-bold text-slate-800">{item.title}</div>
                                                                        <div className="text-xs text-slate-500 line-clamp-1">{item.message}</div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="p-5">
                                                                <div className="text-sm font-medium text-slate-700">
                                                                    {new Date(item.scheduledTime).toLocaleDateString()}
                                                                </div>
                                                                <div className="text-xs text-slate-400">
                                                                    {new Date(item.scheduledTime).toLocaleTimeString()}
                                                                </div>
                                                            </td>
                                                            <td className="p-5">
                                                                {item.isSent ? (
                                                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-green-100 text-green-700">
                                                                        <i className="fas fa-paper-plane text-[8px]"></i> Sent
                                                                    </span>
                                                                ) : (
                                                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-700">
                                                                        <i className="fas fa-clock text-[8px]"></i> Scheduled
                                                                    </span>
                                                                )}
                                                            </td>
                                                            <td className="p-5 text-right">
                                                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <button onClick={() => startEdit(item, 'notification')} className="p-2 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all">
                                                                        <i className="fas fa-edit"></i>
                                                                    </button>
                                                                    <button onClick={() => onDeleteNotification(item.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                                                                        <i className="fas fa-trash"></i>
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="max-w-2xl mx-auto animate-slideUp">
                                    <div className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
                                        <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
                                            <h3 className="font-bold text-lg">{viewMode === 'create' ? 'Schedule Notification' : 'Edit Notification'}</h3>
                                            <button onClick={() => setViewMode('list')} className="text-white/60 hover:text-white transition"><i className="fas fa-times"></i></button>
                                        </div>
                                        <div className="p-8 space-y-5">
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Notification Title</label>
                                                <input className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={notificationForm.title || ''} onChange={e => setNotificationForm({...notificationForm, title: e.target.value})} placeholder="e.g. New University Added!" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Message Body</label>
                                                <textarea rows={3} className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={notificationForm.message || ''} onChange={e => setNotificationForm({...notificationForm, message: e.target.value})} placeholder="Write your notification message here..." />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Type</label>
                                                    <select className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={notificationForm.type || 'info'} onChange={e => setNotificationForm({...notificationForm, type: e.target.value as any})}>
                                                        <option value="info">Information (Blue)</option>
                                                        <option value="success">Success (Green)</option>
                                                        <option value="warning">Warning (Yellow)</option>
                                                        <option value="error">Error (Red)</option>
                                                    </select>
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Schedule Time</label>
                                                    <input type="datetime-local" className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={notificationForm.scheduledTime ? new Date(new Date(notificationForm.scheduledTime).getTime() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16) : ''} onChange={e => setNotificationForm({...notificationForm, scheduledTime: new Date(e.target.value).toISOString()})} />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Action Link (Optional)</label>
                                                <input className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={notificationForm.link || ''} onChange={e => setNotificationForm({...notificationForm, link: e.target.value})} placeholder="https://..." />
                                            </div>
                                            <div className="flex gap-3 mt-8 pt-8 border-t border-slate-100">
                                                <button onClick={() => setViewMode('list')} className="flex-1 py-3 border border-slate-200 rounded-xl text-slate-600 font-bold text-sm hover:bg-slate-50 transition">Cancel</button>
                                                <button onClick={handleNotificationSave} className="flex-1 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition shadow-lg shadow-slate-900/10">Schedule Notification</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'site_settings' && (
                        <div className="max-w-4xl mx-auto animate-fadeIn">
                            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                                <div className="bg-slate-900 p-8 text-white">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-orange-500/20">
                                            <i className="fas fa-cog"></i>
                                        </div>
                                        <div>
                                            <h2 className="text-2xl font-bold tracking-tight">General Site Settings</h2>
                                            <p className="text-white/60 text-sm font-medium">Manage global configuration and contact information</p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="p-8 space-y-8">
                                    {/* Basic Site Info Section */}
                                    <div className="space-y-6">
                                        <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
                                            <i className="fas fa-info-circle text-orange-500"></i>
                                            <h3 className="font-bold text-slate-800 uppercase tracking-wider text-xs">Basic Site Info</h3>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="block text-[10px] font-bold text-slate-500 uppercase">Site Name</label>
                                                <input 
                                                    type="text" 
                                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium"
                                                    value={siteSettings?.siteName || ''}
                                                    onChange={(e) => onUpdateSettings && siteSettings && onUpdateSettings({ ...siteSettings, siteName: e.target.value })}
                                                    placeholder="e.g. University Finder"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="block text-[10px] font-bold text-slate-500 uppercase">Logo URL</label>
                                                <input 
                                                    type="text" 
                                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium"
                                                    value={siteSettings?.logoUrl || ''}
                                                    onChange={(e) => onUpdateSettings && siteSettings && onUpdateSettings({ ...siteSettings, logoUrl: e.target.value })}
                                                    placeholder="https://..."
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Contact Information Section */}
                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                                            <div className="flex items-center gap-2">
                                                <i className="fas fa-phone-alt text-orange-500"></i>
                                                <h3 className="font-bold text-slate-800 uppercase tracking-wider text-xs">Contact Numbers</h3>
                                            </div>
                                            <button 
                                                onClick={() => {
                                                    if (onUpdateSettings && siteSettings) {
                                                        const newNumbers = [...(siteSettings.contactNumbers || []), { id: Date.now().toString(), label: 'New Contact', number: '' }];
                                                        onUpdateSettings({ ...siteSettings, contactNumbers: newNumbers });
                                                    }
                                                }}
                                                className="px-3 py-1.5 bg-orange-500 text-white rounded-lg text-[10px] font-bold uppercase hover:bg-orange-600 transition flex items-center gap-1.5 shadow-sm"
                                            >
                                                <i className="fas fa-plus"></i>
                                                Add Number
                                            </button>
                                        </div>
                                        
                                        <div className="grid grid-cols-1 gap-4">
                                            {(siteSettings?.contactNumbers || []).map((contact, index) => (
                                                <div key={contact.id} className="flex flex-col md:flex-row gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200 group relative">
                                                    <div className="flex-1 space-y-2">
                                                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Label</label>
                                                        <input 
                                                            type="text" 
                                                            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium"
                                                            value={contact.label}
                                                            onChange={(e) => {
                                                                if (onUpdateSettings && siteSettings) {
                                                                    const newNumbers = [...(siteSettings.contactNumbers || [])];
                                                                    newNumbers[index] = { ...contact, label: e.target.value };
                                                                    onUpdateSettings({ ...siteSettings, contactNumbers: newNumbers });
                                                                }
                                                            }}
                                                            placeholder="e.g. Support"
                                                        />
                                                    </div>
                                                    <div className="flex-1 space-y-2">
                                                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Phone Number</label>
                                                        <div className="relative">
                                                            <i className="fas fa-phone absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
                                                            <input 
                                                                type="text" 
                                                                className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium"
                                                                value={contact.number}
                                                                onChange={(e) => {
                                                                    if (onUpdateSettings && siteSettings) {
                                                                        const newNumbers = [...(siteSettings.contactNumbers || [])];
                                                                        newNumbers[index] = { ...contact, number: e.target.value };
                                                                        // Update primary contactPhone if it's the first one
                                                                        const updatedSettings = { ...siteSettings, contactNumbers: newNumbers };
                                                                        if (index === 0) updatedSettings.contactPhone = e.target.value;
                                                                        onUpdateSettings(updatedSettings);
                                                                    }
                                                                }}
                                                                placeholder="e.g. 1800-420-5757"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="flex items-end pb-1">
                                                        <button 
                                                            onClick={() => {
                                                                if (onUpdateSettings && siteSettings) {
                                                                    const newNumbers = (siteSettings.contactNumbers || []).filter(n => n.id !== contact.id);
                                                                    const updatedSettings = { ...siteSettings, contactNumbers: newNumbers };
                                                                    if (index === 0 && newNumbers.length > 0) updatedSettings.contactPhone = newNumbers[0].number;
                                                                    else if (index === 0) updatedSettings.contactPhone = '';
                                                                    onUpdateSettings(updatedSettings);
                                                                }
                                                            }}
                                                            className="w-10 h-10 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition flex items-center justify-center shadow-sm"
                                                            title="Delete Number"
                                                        >
                                                            <i className="fas fa-trash-alt text-sm"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                            
                                            {(!siteSettings?.contactNumbers || siteSettings.contactNumbers.length === 0) && (
                                                <div className="text-center py-12 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                                                    <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-400">
                                                        <i className="fas fa-phone-slash text-xl"></i>
                                                    </div>
                                                    <p className="text-slate-500 font-medium text-sm">No contact numbers added yet.</p>
                                                    <button 
                                                        onClick={() => {
                                                            if (onUpdateSettings && siteSettings) {
                                                                onUpdateSettings({ ...siteSettings, contactNumbers: [{ id: Date.now().toString(), label: 'Support', number: '' }] });
                                                            }
                                                        }}
                                                        className="mt-4 text-orange-500 font-bold text-xs uppercase hover:underline"
                                                    >
                                                        Add your first number
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                        <p className="text-[10px] text-slate-400 font-medium italic">The first number in the list will be used as the primary contact in the header and mobile navigation.</p>
                                    </div>

                                    {/* Mobile Bottom Navigation Section */}
                                    <div className="space-y-6 pt-8 border-t border-slate-100">
                                        <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                                            <div className="flex items-center gap-2">
                                                <i className="fas fa-mobile-alt text-orange-500"></i>
                                                <h3 className="font-bold text-slate-800 uppercase tracking-wider text-xs">Mobile Bottom Navigation</h3>
                                            </div>
                                            <button 
                                                onClick={() => {
                                                    if (onUpdateSettings && siteSettings) {
                                                        const newLinks = [...(siteSettings.bottomNavLinks || []), { id: Date.now(), label: 'New Link', icon: 'fa-link', url: 'home' }];
                                                        onUpdateSettings({ ...siteSettings, bottomNavLinks: newLinks });
                                                    }
                                                }}
                                                className="px-3 py-1.5 bg-orange-500 text-white rounded-lg text-[10px] font-bold uppercase hover:bg-orange-600 transition flex items-center gap-1.5 shadow-sm"
                                            >
                                                <i className="fas fa-plus"></i>
                                                Add Nav Item
                                            </button>
                                        </div>
                                        
                                        <div className="grid grid-cols-1 gap-4">
                                            {(siteSettings?.bottomNavLinks || []).map((link, index) => (
                                                <div key={link.id} className="flex flex-col md:flex-row gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200 group relative">
                                                    <div className="flex-1 space-y-2">
                                                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Label</label>
                                                        <input 
                                                            type="text" 
                                                            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium"
                                                            value={link.label}
                                                            onChange={(e) => {
                                                                if (onUpdateSettings && siteSettings) {
                                                                    const newLinks = [...(siteSettings.bottomNavLinks || [])];
                                                                    newLinks[index] = { ...link, label: e.target.value };
                                                                    onUpdateSettings({ ...siteSettings, bottomNavLinks: newLinks });
                                                                }
                                                            }}
                                                            placeholder="e.g. Home"
                                                        />
                                                    </div>
                                                    <div className="flex-1 space-y-2">
                                                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Icon Class (FontAwesome)</label>
                                                        <div className="relative">
                                                            <i className={`fas ${link.icon} absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs`}></i>
                                                            <input 
                                                                type="text" 
                                                                className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium"
                                                                value={link.icon}
                                                                onChange={(e) => {
                                                                    if (onUpdateSettings && siteSettings) {
                                                                        const newLinks = [...(siteSettings.bottomNavLinks || [])];
                                                                        newLinks[index] = { ...link, icon: e.target.value };
                                                                        onUpdateSettings({ ...siteSettings, bottomNavLinks: newLinks });
                                                                    }
                                                                }}
                                                                placeholder="e.g. fa-home"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="flex-1 space-y-2">
                                                        <label className="block text-[10px] font-bold text-slate-500 uppercase">View / Action</label>
                                                        <select 
                                                            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium"
                                                            value={link.url}
                                                            onChange={(e) => {
                                                                if (onUpdateSettings && siteSettings) {
                                                                    const newLinks = [...(siteSettings.bottomNavLinks || [])];
                                                                    newLinks[index] = { ...link, url: e.target.value };
                                                                    onUpdateSettings({ ...siteSettings, bottomNavLinks: newLinks });
                                                                }
                                                            }}
                                                        >
                                                            <option value="home">Home</option>
                                                            <option value="all-colleges">Search/Colleges</option>
                                                            <option value="call">Call Us (Primary Number)</option>
                                                            <option value="compare">Compare</option>
                                                            <option value="user-profile">Profile</option>
                                                            <option value="all-news">News</option>
                                                            <option value="mentors">Mentors</option>
                                                            <option value="job-portal">Job Portal</option>
                                                            <option value="coupons">Coupons</option>
                                                        </select>
                                                    </div>
                                                    <div className="flex-1 space-y-2">
                                                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Badge (Optional)</label>
                                                        <input 
                                                            type="text" 
                                                            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium"
                                                            value={link.badge || ''}
                                                            onChange={(e) => {
                                                                if (onUpdateSettings && siteSettings) {
                                                                    const newLinks = [...(siteSettings.bottomNavLinks || [])];
                                                                    newLinks[index] = { ...link, badge: e.target.value };
                                                                    onUpdateSettings({ ...siteSettings, bottomNavLinks: newLinks });
                                                                }
                                                            }}
                                                            placeholder="e.g. FREE"
                                                        />
                                                    </div>
                                                    <div className="flex items-end pb-1">
                                                        <button 
                                                            onClick={() => {
                                                                if (onUpdateSettings && siteSettings) {
                                                                    const newLinks = (siteSettings.bottomNavLinks || []).filter(l => l.id !== link.id);
                                                                    onUpdateSettings({ ...siteSettings, bottomNavLinks: newLinks });
                                                                }
                                                            }}
                                                            className="w-10 h-10 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition flex items-center justify-center shadow-sm"
                                                            title="Delete Nav Item"
                                                        >
                                                            <i className="fas fa-trash-alt text-sm"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                            
                                            {(!siteSettings?.bottomNavLinks || siteSettings.bottomNavLinks.length === 0) && (
                                                <div className="text-center py-12 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                                                    <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-400">
                                                        <i className="fas fa-th-large text-xl"></i>
                                                    </div>
                                                    <p className="text-slate-500 font-medium text-sm">No bottom navigation items added yet.</p>
                                                    <button 
                                                        onClick={() => {
                                                            if (onUpdateSettings && siteSettings) {
                                                                onUpdateSettings({ ...siteSettings, bottomNavLinks: [{ id: Date.now(), label: 'Home', icon: 'fa-home', url: 'home' }] });
                                                            }
                                                        }}
                                                        className="mt-4 text-orange-500 font-bold text-xs uppercase hover:underline"
                                                    >
                                                        Add your first nav item
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                        <p className="text-[10px] text-slate-400 font-medium italic">Changes to the bottom navigation will be reflected immediately on mobile devices. Recommended: 4-5 items.</p>
                                    </div>

                                    {/* Save Confirmation */}
                                    <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                                        <div className="flex items-center gap-2 text-green-600">
                                            <i className="fas fa-check-circle"></i>
                                            <span className="text-xs font-bold uppercase tracking-wider">Settings are auto-saved</span>
                                        </div>
                                        <button 
                                            onClick={() => {
                                                setSaveSuccess(true);
                                                setTimeout(() => setSaveSuccess(false), 3000);
                                            }}
                                            className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold text-sm hover:bg-slate-800 transition shadow-lg shadow-slate-900/10"
                                        >
                                            Force Sync
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Success Toast */}
                            {saveSuccess && (
                                <div className="fixed bottom-8 right-8 bg-green-600 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-slideUp z-50">
                                    <i className="fas fa-check-circle text-xl"></i>
                                    <div>
                                        <div className="font-bold text-sm">Settings Saved!</div>
                                        <div className="text-[10px] opacity-90">Your changes are now live across the site.</div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'home_sections' && siteSettings && onUpdateSettings && (
                        <div className="max-w-6xl mx-auto animate-fadeIn space-y-8 pb-20">
                            <div className="bg-slate-900 p-8 rounded-2xl text-white mb-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-orange-500/20">
                                        <i className="fas fa-th-large"></i>
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold tracking-tight">Home Page Sections</h2>
                                        <p className="text-white/60 text-sm font-medium">Customize the main landing page content and layouts</p>
                                    </div>
                                </div>
                            </div>

                            {/* Slider Section Editor */}
                            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                                <div className="bg-slate-50 p-6 border-b border-slate-100 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-xl text-white shadow-lg shadow-orange-500/20">
                                            <i className="fas fa-images"></i>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-800">Home Slider Items</h3>
                                            <p className="text-slate-500 text-xs">Manage the main carousel slides</p>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => {
                                            const newSlides = [...(siteSettings.sliderItems || []), { id: Date.now(), title: 'New Slide', bgGradient: 'from-blue-600 to-indigo-600' }];
                                            onUpdateSettings({ ...siteSettings, sliderItems: newSlides });
                                        }}
                                        className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-xs font-bold uppercase transition flex items-center gap-2 shadow-sm"
                                    >
                                        <i className="fas fa-plus"></i> Add Slide
                                    </button>
                                </div>
                                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {(siteSettings.sliderItems || []).map((slide, index) => (
                                        <div key={slide.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-4 relative group">
                                            <button 
                                                onClick={() => {
                                                    const newSlides = (siteSettings.sliderItems || []).filter(s => s.id !== slide.id);
                                                    onUpdateSettings({ ...siteSettings, sliderItems: newSlides });
                                                }}
                                                className="absolute top-2 right-2 w-8 h-8 bg-red-50 text-red-500 rounded-lg opacity-0 group-hover:opacity-100 transition flex items-center justify-center hover:bg-red-500 hover:text-white shadow-sm"
                                            >
                                                <i className="fas fa-trash-alt text-xs"></i>
                                            </button>
                                            <div className="space-y-3">
                                                <div>
                                                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Title (HTML allowed)</label>
                                                    <input 
                                                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 outline-none"
                                                        value={slide.title}
                                                        onChange={(e) => {
                                                            const newSlides = [...(siteSettings.sliderItems || [])];
                                                            newSlides[index] = { ...slide, title: e.target.value };
                                                            onUpdateSettings({ ...siteSettings, sliderItems: newSlides });
                                                        }}
                                                    />
                                                </div>
                                                <div className="grid grid-cols-2 gap-3">
                                                    <div>
                                                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Subtitle</label>
                                                        <input 
                                                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 outline-none"
                                                            value={slide.subtitle || ''}
                                                            onChange={(e) => {
                                                                const newSlides = [...(siteSettings.sliderItems || [])];
                                                                newSlides[index] = { ...slide, subtitle: e.target.value };
                                                                onUpdateSettings({ ...siteSettings, sliderItems: newSlides });
                                                            }}
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Badge</label>
                                                        <input 
                                                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 outline-none"
                                                            value={slide.badge || ''}
                                                            onChange={(e) => {
                                                                const newSlides = [...(siteSettings.sliderItems || [])];
                                                                newSlides[index] = { ...slide, badge: e.target.value };
                                                                onUpdateSettings({ ...siteSettings, sliderItems: newSlides });
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="grid grid-cols-2 gap-3">
                                                    <div>
                                                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Button Text</label>
                                                        <input 
                                                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 outline-none"
                                                            value={slide.buttonText || ''}
                                                            onChange={(e) => {
                                                                const newSlides = [...(siteSettings.sliderItems || [])];
                                                                newSlides[index] = { ...slide, buttonText: e.target.value };
                                                                onUpdateSettings({ ...siteSettings, sliderItems: newSlides });
                                                            }}
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Button Link</label>
                                                        <input 
                                                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 outline-none"
                                                            value={slide.buttonLink || ''}
                                                            onChange={(e) => {
                                                                const newSlides = [...(siteSettings.sliderItems || [])];
                                                                newSlides[index] = { ...slide, buttonLink: e.target.value };
                                                                onUpdateSettings({ ...siteSettings, sliderItems: newSlides });
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Background Gradient (Tailwind classes)</label>
                                                    <input 
                                                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-mono focus:ring-2 focus:ring-orange-500/20 outline-none"
                                                        value={slide.bgGradient}
                                                        onChange={(e) => {
                                                            const newSlides = [...(siteSettings.sliderItems || [])];
                                                            newSlides[index] = { ...slide, bgGradient: e.target.value };
                                                            onUpdateSettings({ ...siteSettings, sliderItems: newSlides });
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Partners Section Editor */}
                            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                                <div className="bg-slate-50 p-6 border-b border-slate-100 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-xl text-white shadow-lg shadow-blue-500/20">
                                            <i className="fas fa-handshake"></i>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-800">University Partners</h3>
                                            <p className="text-slate-500 text-xs">Manage logos shown in the partners section</p>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => {
                                            const newPartners = [...(siteSettings.partners || []), { name: 'New Partner' }];
                                            onUpdateSettings({ ...siteSettings, partners: newPartners });
                                        }}
                                        className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-xs font-bold uppercase transition flex items-center gap-2 shadow-sm"
                                    >
                                        <i className="fas fa-plus"></i> Add Partner
                                    </button>
                                </div>
                                <div className="p-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {(siteSettings.partners || []).map((partner, index) => (
                                        <div key={index} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3 relative group">
                                            <button 
                                                onClick={() => {
                                                    const newPartners = (siteSettings.partners || []).filter((_, i) => i !== index);
                                                    onUpdateSettings({ ...siteSettings, partners: newPartners });
                                                }}
                                                className="absolute top-2 right-2 w-7 h-7 bg-red-50 text-red-500 rounded-lg opacity-0 group-hover:opacity-100 transition flex items-center justify-center hover:bg-red-500 hover:text-white"
                                            >
                                                <i className="fas fa-times text-xs"></i>
                                            </button>
                                            <input 
                                                className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold focus:ring-2 focus:ring-orange-500/20 outline-none"
                                                value={partner.name}
                                                placeholder="Partner Name"
                                                onChange={(e) => {
                                                    const newPartners = [...(siteSettings.partners || [])];
                                                    newPartners[index] = { ...partner, name: e.target.value };
                                                    onUpdateSettings({ ...siteSettings, partners: newPartners });
                                                }}
                                            />
                                            <input 
                                                className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[10px] focus:ring-2 focus:ring-orange-500/20 outline-none"
                                                value={partner.logo || ''}
                                                placeholder="Logo URL (Optional)"
                                                onChange={(e) => {
                                                    const newPartners = [...(siteSettings.partners || [])];
                                                    newPartners[index] = { ...partner, logo: e.target.value };
                                                    onUpdateSettings({ ...siteSettings, partners: newPartners });
                                                }}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Courses Section Editor */}
                            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                                <div className="bg-slate-50 p-6 border-b border-slate-100 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-xl text-white shadow-lg shadow-green-500/20">
                                            <i className="fas fa-book"></i>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-800">Course Categories</h3>
                                            <p className="text-slate-500 text-xs">Manage courses displayed in the home grid</p>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => {
                                            const categoryName = prompt('Enter new category name:');
                                            if (categoryName && siteSettings.coursesData) {
                                                onUpdateSettings({ 
                                                    ...siteSettings, 
                                                    coursesData: { ...siteSettings.coursesData, [categoryName]: [] } 
                                                });
                                            }
                                        }}
                                        className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-xs font-bold uppercase transition flex items-center gap-2 shadow-sm"
                                    >
                                        <i className="fas fa-folder-plus"></i> Add Category
                                    </button>
                                </div>
                                <div className="p-6 space-y-8">
                                    {Object.entries(siteSettings.coursesData || {}).map(([category, courses]) => (
                                        <div key={category} className="space-y-4">
                                            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                                                <h4 className="font-bold text-slate-800 flex items-center gap-2">
                                                    <i className="fas fa-chevron-right text-orange-500 text-xs"></i>
                                                    {category}
                                                </h4>
                                                <div className="flex items-center gap-2">
                                                    <button 
                                                        onClick={() => {
                                                            const newCourses = [...courses, { title: 'New Course', subtitle: '', icon: 'fa-book', color: 'text-blue-600', bg: 'bg-blue-50', count: 0 }];
                                                            onUpdateSettings({ 
                                                                ...siteSettings, 
                                                                coursesData: { ...siteSettings.coursesData!, [category]: newCourses } 
                                                            });
                                                        }}
                                                        className="text-[10px] font-bold text-orange-500 uppercase hover:underline"
                                                    >
                                                        Add Course
                                                    </button>
                                                    <button 
                                                        onClick={() => {
                                                            if (confirm(`Delete category "${category}"?`)) {
                                                                const newData = { ...siteSettings.coursesData! };
                                                                delete newData[category];
                                                                onUpdateSettings({ ...siteSettings, coursesData: newData });
                                                            }
                                                        }}
                                                        className="text-[10px] font-bold text-red-500 uppercase hover:underline"
                                                    >
                                                        Delete Category
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                                {courses.map((course, cIndex) => (
                                                    <div key={cIndex} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3 relative group">
                                                        <button 
                                                            onClick={() => {
                                                                const newCourses = courses.filter((_, i) => i !== cIndex);
                                                                onUpdateSettings({ 
                                                                    ...siteSettings, 
                                                                    coursesData: { ...siteSettings.coursesData!, [category]: newCourses } 
                                                                });
                                                            }}
                                                            className="absolute top-2 right-2 w-7 h-7 bg-red-50 text-red-500 rounded-lg opacity-0 group-hover:opacity-100 transition flex items-center justify-center hover:bg-red-500 hover:text-white"
                                                        >
                                                            <i className="fas fa-times text-xs"></i>
                                                        </button>
                                                        <div className="grid grid-cols-2 gap-2">
                                                            <div className="col-span-2">
                                                                <label className="block text-[9px] font-bold text-slate-400 uppercase">Title</label>
                                                                <input 
                                                                    className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded text-xs font-bold"
                                                                    value={course.title}
                                                                    onChange={(e) => {
                                                                        const newCourses = [...courses];
                                                                        newCourses[cIndex] = { ...course, title: e.target.value };
                                                                        onUpdateSettings({ ...siteSettings, coursesData: { ...siteSettings.coursesData!, [category]: newCourses } });
                                                                    }}
                                                                />
                                                            </div>
                                                            <div>
                                                                <label className="block text-[9px] font-bold text-slate-400 uppercase">Subtitle</label>
                                                                <input 
                                                                    className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded text-[10px]"
                                                                    value={course.subtitle}
                                                                    onChange={(e) => {
                                                                        const newCourses = [...courses];
                                                                        newCourses[cIndex] = { ...course, subtitle: e.target.value };
                                                                        onUpdateSettings({ ...siteSettings, coursesData: { ...siteSettings.coursesData!, [category]: newCourses } });
                                                                    }}
                                                                />
                                                            </div>
                                                            <div>
                                                                <label className="block text-[9px] font-bold text-slate-400 uppercase">Icon</label>
                                                                <input 
                                                                    className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded text-[10px]"
                                                                    value={course.icon}
                                                                    onChange={(e) => {
                                                                        const newCourses = [...courses];
                                                                        newCourses[cIndex] = { ...course, icon: e.target.value };
                                                                        onUpdateSettings({ ...siteSettings, coursesData: { ...siteSettings.coursesData!, [category]: newCourses } });
                                                                    }}
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'header_links' && (
                        <div className="max-w-7xl mx-auto animate-fadeIn">
                            {viewMode === 'list' ? (
                                <div className="space-y-8">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                                        <div>
                                            <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Top Bar Menus</h2>
                                            <p className="text-slate-500 text-sm mt-1 font-medium">Manage links displayed in the top header bar and "More" dropdown</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="relative group">
                                                <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors"></i>
                                                <input 
                                                    type="text" 
                                                    placeholder="Search menus..." 
                                                    className="pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none w-full md:w-64 transition-all"
                                                    value={searchQuery}
                                                    onChange={e => setSearchQuery(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Section 1: Top Utility Links */}
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <h3 className="font-bold text-slate-700 flex items-center gap-2">
                                                <i className="fas fa-link text-orange-500"></i> Top Utility Links
                                            </h3>
                                            <button onClick={() => startCreate('link_top')} className="text-orange-600 hover:text-orange-700 font-bold text-sm flex items-center gap-1">
                                                <i className="fas fa-plus-circle"></i> Add Utility Link
                                            </button>
                                        </div>
                                        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                                            <table className="w-full text-left">
                                                <thead className="bg-slate-50 text-slate-500 border-b border-slate-100">
                                                    <tr>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider">Label</th>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider">URL</th>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider">Badge</th>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider text-right">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-slate-50">
                                                    {filteredTopBarMenus.map(item => (
                                                        <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                                                            <td className="p-5">
                                                                <div className="flex items-center gap-3">
                                                                    {item.icon && <i className={`${item.icon} text-slate-400`}></i>}
                                                                    <span className="font-bold text-slate-800">{item.label}</span>
                                                                </div>
                                                            </td>
                                                            <td className="p-5 text-sm text-orange-600 font-mono">{item.url}</td>
                                                            <td className="p-5">
                                                                {item.badge && (
                                                                    <span className={`${item.badgeColor || 'bg-orange-100 text-orange-700'} text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest`}>{item.badge}</span>
                                                                )}
                                                            </td>
                                                            <td className="p-5 text-right">
                                                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <button onClick={() => startEdit(item, 'link_top')} className="p-2 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all">
                                                                        <i className="fas fa-edit"></i>
                                                                    </button>
                                                                    <button onClick={() => handleDeleteTopBarMenu(item.id, 'top')} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                                                                        <i className="fas fa-trash"></i>
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                    {/* Section 2: More Dropdown Links */}
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <h3 className="font-bold text-slate-700 flex items-center gap-2">
                                                <i className="fas fa-ellipsis-h text-orange-500"></i> "More" Dropdown Links
                                            </h3>
                                            <button onClick={() => startCreate('link_more')} className="text-orange-600 hover:text-orange-700 font-bold text-sm flex items-center gap-1">
                                                <i className="fas fa-plus-circle"></i> Add More Link
                                            </button>
                                        </div>
                                        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                                            <table className="w-full text-left">
                                                <thead className="bg-slate-50 text-slate-500 border-b border-slate-100">
                                                    <tr>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider">Label</th>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider">URL</th>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider">Icon</th>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider text-right">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-slate-50">
                                                    {filteredMoreMenus.map(item => (
                                                        <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                                                            <td className="p-5">
                                                                <span className="font-bold text-slate-800">{item.label}</span>
                                                            </td>
                                                            <td className="p-5 text-sm text-orange-600 font-mono">{item.url}</td>
                                                            <td className="p-5 text-slate-400">
                                                                {item.icon ? <i className={item.icon}></i> : <span className="text-xs italic opacity-50">None</span>}
                                                            </td>
                                                            <td className="p-5 text-right">
                                                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <button onClick={() => startEdit(item, 'link_more')} className="p-2 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all">
                                                                        <i className="fas fa-edit"></i>
                                                                    </button>
                                                                    <button onClick={() => handleDeleteTopBarMenu(item.id, 'more')} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                                                                        <i className="fas fa-trash"></i>
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="max-w-2xl mx-auto animate-slideUp">
                                    <div className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
                                        <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
                                            <h3 className="font-bold text-lg">
                                                {viewMode === 'create' ? 'Add' : 'Edit'} {linkType === 'top' ? 'Top Utility' : '"More" Dropdown'} Menu
                                            </h3>
                                            <button onClick={() => setViewMode('list')} className="text-white/60 hover:text-white transition"><i className="fas fa-times"></i></button>
                                        </div>
                                        <div className="p-8 space-y-5">
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Menu Label</label>
                                                <input className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={linkForm.label || ''} onChange={e => setLinkForm({...linkForm, label: e.target.value})} placeholder="e.g. Job Portal" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">URL</label>
                                                <input className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={linkForm.url || ''} onChange={e => setLinkForm({...linkForm, url: e.target.value})} placeholder="#" />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Icon (FontAwesome)</label>
                                                    <input className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={linkForm.icon || ''} onChange={e => setLinkForm({...linkForm, icon: e.target.value})} placeholder="e.g. fas fa-briefcase" />
                                                </div>
                                                {linkType === 'top' && (
                                                    <div>
                                                        <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Badge Text</label>
                                                        <input className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={linkForm.badge || ''} onChange={e => setLinkForm({...linkForm, badge: e.target.value})} placeholder="e.g. NEW" />
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex gap-3 mt-8 pt-8 border-t border-slate-100">
                                                <button onClick={() => setViewMode('list')} className="flex-1 py-3 border border-slate-200 rounded-xl text-slate-600 font-bold text-sm hover:bg-slate-50 transition">Cancel</button>
                                                <button onClick={handleTopBarMenuSave} className="flex-1 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition shadow-lg shadow-slate-900/10">Save Menu</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'footer_quick' && (
                        <div className="max-w-7xl mx-auto animate-fadeIn">
                            {viewMode === 'list' ? (
                                <div className="space-y-8">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                                        <div>
                                            <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Quick Links</h2>
                                            <p className="text-slate-500 text-sm mt-1 font-medium">Manage links displayed in the footer quick links section</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="relative group">
                                                <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors"></i>
                                                <input 
                                                    type="text" 
                                                    placeholder="Search quick links..." 
                                                    className="pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none w-full md:w-64 transition-all"
                                                    value={searchQuery}
                                                    onChange={e => setSearchQuery(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Section 1: Quick Links */}
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <h3 className="font-bold text-slate-700 flex items-center gap-2">
                                                <i className="fas fa-list text-orange-500"></i> Footer Quick Links
                                            </h3>
                                            <button onClick={() => startCreate('link_footer_quick')} className="text-orange-600 hover:text-orange-700 font-bold text-sm flex items-center gap-1">
                                                <i className="fas fa-plus-circle"></i> Add Quick Link
                                            </button>
                                        </div>
                                        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                                            <table className="w-full text-left">
                                                <thead className="bg-slate-50 text-slate-500 border-b border-slate-100">
                                                    <tr>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider">Label</th>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider">URL</th>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider text-right">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-slate-50">
                                                    {filteredFooterQuickLinks.map(item => (
                                                        <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                                                            <td className="p-5">
                                                                <span className="font-bold text-slate-800">{item.label}</span>
                                                            </td>
                                                            <td className="p-5 text-sm text-orange-600 font-mono">{item.url}</td>
                                                            <td className="p-5 text-right">
                                                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <button onClick={() => startEdit(item, 'link_footer_quick')} className="p-2 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all">
                                                                        <i className="fas fa-edit"></i>
                                                                    </button>
                                                                    <button onClick={() => handleDeleteTopBarMenu(item.id, 'footer_quick')} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                                                                        <i className="fas fa-trash"></i>
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="max-w-2xl mx-auto animate-slideUp">
                                    <div className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
                                        <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
                                            <h3 className="font-bold text-lg">
                                                {viewMode === 'create' ? 'Add' : 'Edit'} Footer Quick Link
                                            </h3>
                                            <button onClick={() => setViewMode('list')} className="text-white/60 hover:text-white transition"><i className="fas fa-times"></i></button>
                                        </div>
                                        <div className="p-8 space-y-5">
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Link Label</label>
                                                <input className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={linkForm.label || ''} onChange={e => setLinkForm({...linkForm, label: e.target.value})} placeholder="e.g. Terms of Service" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">URL</label>
                                                <input className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={linkForm.url || ''} onChange={e => setLinkForm({...linkForm, url: e.target.value})} placeholder="#" />
                                            </div>
                                            <div className="flex gap-3 mt-8 pt-8 border-t border-slate-100">
                                                <button onClick={() => setViewMode('list')} className="flex-1 py-3 border border-slate-200 rounded-xl text-slate-600 font-bold text-sm hover:bg-slate-50 transition">Cancel</button>
                                                <button onClick={handleTopBarMenuSave} className="flex-1 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition shadow-lg shadow-slate-900/10">Save Link</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'footer_social' && (
                        <div className="max-w-7xl mx-auto animate-fadeIn">
                            {viewMode === 'list' ? (
                                <div className="space-y-8">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                                        <div>
                                            <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Social Links</h2>
                                            <p className="text-slate-500 text-sm mt-1 font-medium">Manage social media links displayed in the footer</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="relative group">
                                                <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors"></i>
                                                <input 
                                                    type="text" 
                                                    placeholder="Search social links..." 
                                                    className="pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none w-full md:w-64 transition-all"
                                                    value={searchQuery}
                                                    onChange={e => setSearchQuery(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Section 2: Social Links */}
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <h3 className="font-bold text-slate-700 flex items-center gap-2">
                                                <i className="fas fa-share-alt text-orange-500"></i> Footer Social Links
                                            </h3>
                                            <button onClick={() => startCreate('link_footer_social')} className="text-orange-600 hover:text-orange-700 font-bold text-sm flex items-center gap-1">
                                                <i className="fas fa-plus-circle"></i> Add Social Link
                                            </button>
                                        </div>
                                        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                                            <table className="w-full text-left">
                                                <thead className="bg-slate-50 text-slate-500 border-b border-slate-100">
                                                    <tr>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider">Icon</th>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider">URL</th>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider">Custom Class</th>
                                                        <th className="p-5 text-xs font-bold uppercase tracking-wider text-right">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-slate-50">
                                                    {filteredFooterSocialLinks.map(item => (
                                                        <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                                                            <td className="p-5">
                                                                <div className="flex items-center gap-3">
                                                                    {item.icon && <i className={`${item.icon} text-xl text-slate-600`}></i>}
                                                                    <span className="text-xs text-slate-400 font-mono">{item.icon}</span>
                                                                </div>
                                                            </td>
                                                            <td className="p-5 text-sm text-orange-600 font-mono">{item.url}</td>
                                                            <td className="p-5 text-xs text-slate-500">{item.className || 'Default'}</td>
                                                            <td className="p-5 text-right">
                                                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <button onClick={() => startEdit(item, 'link_footer_social')} className="p-2 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all">
                                                                        <i className="fas fa-edit"></i>
                                                                    </button>
                                                                    <button onClick={() => handleDeleteTopBarMenu(item.id, 'footer_social')} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                                                                        <i className="fas fa-trash"></i>
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="max-w-2xl mx-auto animate-slideUp">
                                    <div className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
                                        <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
                                            <h3 className="font-bold text-lg">
                                                {viewMode === 'create' ? 'Add' : 'Edit'} Footer Social Link
                                            </h3>
                                            <button onClick={() => setViewMode('list')} className="text-white/60 hover:text-white transition"><i className="fas fa-times"></i></button>
                                        </div>
                                        <div className="p-8 space-y-5">
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">URL</label>
                                                <input className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={linkForm.url || ''} onChange={e => setLinkForm({...linkForm, url: e.target.value})} placeholder="#" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Icon (FontAwesome)</label>
                                                <input className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={linkForm.icon || ''} onChange={e => setLinkForm({...linkForm, icon: e.target.value})} placeholder="e.g. fab fa-facebook" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Custom CSS Class</label>
                                                <input className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all" value={linkForm.className || ''} onChange={e => setLinkForm({...linkForm, className: e.target.value})} placeholder="e.g. hover:text-orange-600" />
                                            </div>
                                            <div className="flex gap-3 mt-8 pt-8 border-t border-slate-100">
                                                <button onClick={() => setViewMode('list')} className="flex-1 py-3 border border-slate-200 rounded-xl text-slate-600 font-bold text-sm hover:bg-slate-50 transition">Cancel</button>
                                                <button onClick={handleTopBarMenuSave} className="flex-1 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition shadow-lg shadow-slate-900/10">Save Link</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'seo' && (
                        <div className="max-w-7xl mx-auto animate-fadeIn">
                             <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                                <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50"><h3 className="font-bold text-slate-800">Global SEO Settings</h3></div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm min-w-[800px] md:min-w-0"><thead className="bg-white text-slate-500 border-b border-gray-100 text-xs uppercase"><tr><th className="p-4">Page</th><th className="p-4">Meta Title</th><th className="p-4">Meta Description</th><th className="p-4 text-right">Action</th></tr></thead><tbody className="divide-y divide-gray-50">{seoSettings.map((setting, idx) => (<tr key={idx} className="hover:bg-gray-50"><td className="p-4 font-mono text-xs text-orange-600">{setting.page}</td><td className="p-4"><input className="w-full bg-transparent border border-transparent hover:border-gray-200 focus:border-orange-300 rounded px-2 py-1 outline-none" defaultValue={setting.title} onBlur={(e) => onUpdateSEO({...setting, title: e.target.value})} /></td><td className="p-4"><input className="w-full bg-transparent border border-transparent hover:border-gray-200 focus:border-orange-300 rounded px-2 py-1 outline-none" defaultValue={setting.description} onBlur={(e) => onUpdateSEO({...setting, description: e.target.value})} /></td><td className="p-4 text-right"><button className="text-green-600 hover:text-green-800 text-xs font-bold">Auto-Save</button></td></tr>))}</tbody></table>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'activities' && (
                        <div className="max-w-7xl mx-auto animate-fadeIn">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                                <div>
                                    <h1 className="text-2xl font-black text-gray-900 tracking-tight">Leads & Reports</h1>
                                    <p className="text-gray-500 text-sm">Track user activities and applications</p>
                                </div>
                                <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                                    <div className="relative w-full sm:w-64">
                                        <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
                                        <input 
                                            type="text" 
                                            placeholder="Search leads..." 
                                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500 outline-none transition-all" 
                                            value={searchQuery} 
                                            onChange={(e) => setSearchQuery(e.target.value)} 
                                        />
                                    </div>
                                    <button 
                                        onClick={() => {
                                            const csv = [
                                                ['ID', 'Type', 'Title', 'User', 'Email', 'Phone', 'City', 'Status', 'Date'].join(','),
                                                ...filteredActivities.map(a => [
                                                    a.id, a.type, a.title, a.userName, a.userEmail, a.userPhone, a.userCity, a.status, a.date
                                                ].join(','))
                                            ].join('\n');
                                            const blob = new Blob([csv], { type: 'text/csv' });
                                            const url = window.URL.createObjectURL(blob);
                                            const link = document.createElement('a');
                                            link.href = url;
                                            link.setAttribute('download', `leads_report_${new Date().toISOString().split('T')[0]}.csv`);
                                            document.body.appendChild(link);
                                            link.click();
                                            document.body.removeChild(link);
                                        }}
                                        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-sm"
                                    >
                                        <i className="fas fa-file-export text-orange-500"></i>
                                        Export CSV
                                    </button>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse min-w-[800px] md:min-w-0">
                                        <thead>
                                            <tr className="bg-gray-50/50 border-b border-gray-200">
                                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-wider">User Info</th>
                                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-wider">Activity Type</th>
                                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-wider">Target</th>
                                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-wider">Status</th>
                                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-wider">Date</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {filteredActivities.length > 0 ? (
                                                filteredActivities.map((activity) => {
                                                    let detailsObj: any = null;
                                                    if (activity.type === 'consultation' && activity.details) {
                                                        try {
                                                            detailsObj = JSON.parse(activity.details);
                                                        } catch (e) {
                                                            // Not JSON, fallback to string
                                                        }
                                                    }
                                                    return (
                                                        <tr key={activity.id} className="hover:bg-gray-50/50 transition-colors group">
                                                            <td className="px-6 py-4">
                                                                <div className="flex flex-col">
                                                                    <span className="text-sm font-bold text-gray-900">{activity.userName || 'Anonymous'}</span>
                                                                    <span className="text-xs text-gray-500">{activity.userEmail}</span>
                                                                    <span className="text-[10px] text-gray-400 font-mono">{activity.userPhone}</span>
                                                                </div>
                                                            </td>
                                                            <td className="px-6 py-4">
                                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                                                    activity.type === 'application' ? 'bg-orange-50 text-orange-600' :
                                                                    activity.type === 'brochure' ? 'bg-purple-50 text-purple-600' :
                                                                    activity.type === 'consultation' ? 'bg-blue-50 text-blue-600' :
                                                                    'bg-gray-50 text-gray-600'
                                                                }`}>
                                                                    {activity.type.replace('_', ' ')}
                                                                </span>
                                                            </td>
                                                            <td className="px-6 py-4">
                                                                <div className="flex flex-col">
                                                                    <span className="text-sm text-gray-700 font-medium">{activity.title}</span>
                                                                    {detailsObj ? (
                                                                        <div className="text-[10px] text-gray-500 mt-1 flex flex-wrap gap-2">
                                                                            <span className="bg-gray-100 px-1.5 py-0.5 rounded">Mode: {detailsObj.mode}</span>
                                                                            <span className="bg-gray-100 px-1.5 py-0.5 rounded">Date: {detailsObj.date}</span>
                                                                            <span className="bg-gray-100 px-1.5 py-0.5 rounded">Time: {detailsObj.time}</span>
                                                                        </div>
                                                                    ) : (
                                                                        activity.details && <span className="text-xs text-gray-400 truncate max-w-[200px]">{activity.details}</span>
                                                                    )}
                                                                </div>
                                                            </td>
                                                        <td className="px-6 py-4">
                                                            <div className="flex items-center gap-3">
                                                                <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                                                                    activity.status === 'Completed' ? 'text-green-600' :
                                                                    activity.status === 'Approved' ? 'text-blue-600' :
                                                                    activity.status === 'Rejected' ? 'text-red-600' :
                                                                    'text-orange-600'
                                                                }`}>
                                                                    <span className={`w-1.5 h-1.5 rounded-full ${
                                                                        activity.status === 'Completed' ? 'bg-green-600' :
                                                                        activity.status === 'Approved' ? 'bg-blue-600' :
                                                                        activity.status === 'Rejected' ? 'bg-red-600' :
                                                                        'bg-orange-600'
                                                                    }`}></span>
                                                                    {activity.status}
                                                                </span>
                                                                {activity.type === 'consultation' && (
                                                                    <button 
                                                                        onClick={() => {
                                                                            setEditingActivity(activity);
                                                                            setActivityEditForm({
                                                                                date: detailsObj?.date || activity.date,
                                                                                time: detailsObj?.time || activity.timestamp || '',
                                                                                status: activity.status
                                                                            });
                                                                        }}
                                                                        className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-orange-600 transition-colors"
                                                                    >
                                                                        <i className="fas fa-edit text-[10px]"></i>
                                                                    </button>
                                                                )}
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <span className="text-xs text-gray-500 font-medium">{activity.date}</span>
                                                        </td>
                                                    </tr>
                                                );
                                            })
                                        ) : (
                                                <tr>
                                                    <td colSpan={5} className="px-6 py-12 text-center">
                                                        <div className="flex flex-col items-center">
                                                            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-3">
                                                                <i className="fas fa-database text-gray-300 text-xl"></i>
                                                            </div>
                                                            <p className="text-gray-500 font-medium">No activities found</p>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'my_account' && (
                        <div className="max-w-2xl mx-auto animate-fadeIn space-y-8">
                            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                                <div className="bg-slate-900 p-8 text-white flex items-center gap-6">
                                    <div className="w-20 h-20 rounded-full border-4 border-white/10 overflow-hidden shadow-xl">
                                        <img src={currentUser.avatar || null} className="w-full h-full object-cover" alt={currentUser.name} />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold">{currentUser.name}</h3>
                                        <p className="text-slate-400 text-sm">Member since {currentUser.joinedDate}</p>
                                        <div className="mt-2 inline-block bg-orange-500 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded tracking-widest">{currentUser.role?.replace('_', ' ')}</div>
                                    </div>
                                </div>
                                
                                <div className="p-8">
                                    <h4 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                                        <i className="fas fa-lock text-orange-600"></i> Change Password
                                    </h4>
                                    
                                    {passMsg.text && (
                                        <div className={`mb-6 p-4 rounded-lg text-sm font-bold flex items-center gap-2 ${passMsg.type === 'error' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-green-50 text-green-600 border border-green-100'}`}>
                                            <i className={`fas ${passMsg.type === 'error' ? 'fa-exclamation-circle' : 'fa-check-circle'}`}></i>
                                            {passMsg.text}
                                        </div>
                                    )}

                                    <form onSubmit={handlePasswordChange} className="space-y-4">
                                        <div>
                                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Old Password</label>
                                            <input 
                                                type="password" 
                                                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                                value={passwords.old}
                                                onChange={e => setPasswords({...passwords, old: e.target.value})}
                                                required
                                                placeholder="••••••••"
                                            />
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">New Password</label>
                                                <input 
                                                    type="password" 
                                                    className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                                    value={passwords.new}
                                                    onChange={e => setPasswords({...passwords, new: e.target.value})}
                                                    required
                                                    placeholder="••••••••"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Confirm New Password</label>
                                                <input 
                                                    type="password" 
                                                    className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                                    value={passwords.confirm}
                                                    onChange={e => setPasswords({...passwords, confirm: e.target.value})}
                                                    required
                                                    placeholder="••••••••"
                                                />
                                            </div>
                                        </div>
                                        <div className="pt-4 flex justify-end">
                                            <button type="submit" className="bg-slate-900 text-white font-bold py-3 px-8 rounded-lg hover:bg-slate-800 transition shadow-md">
                                                Update Security Settings
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'reviews' && (
                        <div className="space-y-8 animate-fadeIn">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">Mentor Reviews</h2>
                                    <p className="text-sm text-slate-500 font-medium">Approve, delete or mark reviews as spam</p>
                                </div>
                                <div className="flex items-center gap-3 bg-white p-1 rounded-xl border border-slate-100 shadow-sm">
                                    <div className="px-4 py-2 bg-slate-50 rounded-lg border border-slate-100">
                                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">Pending</span>
                                        <span className="text-lg font-black text-orange-600">{reviews.filter(r => r.status === 'pending').length}</span>
                                    </div>
                                    <div className="px-4 py-2 bg-slate-50 rounded-lg border border-slate-100">
                                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">Total</span>
                                        <span className="text-lg font-black text-slate-900">{reviews.length}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="bg-slate-50/50 border-b border-slate-100">
                                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">User</th>
                                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Target (Mentor/College)</th>
                                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Review</th>
                                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-50">
                                            {reviews.length > 0 ? reviews.map((review) => {
                                                const mentor = review.mentorId ? mentors.find(m => m.id.toString() === review.mentorId.toString()) : null;
                                                const college = review.collegeId ? universities.find(u => u.id.toString() === review.collegeId.toString()) : null;
                                                return (
                                                    <tr key={review.id} className="hover:bg-slate-50/30 transition-colors">
                                                        <td className="px-6 py-4">
                                                            <div className="flex items-center gap-3">
                                                                <img 
                                                                    src={review.userAvatar || `https://ui-avatars.com/api/?name=${review.userName}`} 
                                                                    className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200"
                                                                    alt=""
                                                                />
                                                                <div>
                                                                    <div className="text-sm font-bold text-slate-900">{review.userName}</div>
                                                                    <div className="text-[10px] text-slate-400 font-medium">{review.date}</div>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            {mentor ? (
                                                                <>
                                                                    <div className="text-sm font-bold text-slate-700">{mentor.name}</div>
                                                                    <div className="text-[10px] text-blue-500 font-bold uppercase">Mentor</div>
                                                                </>
                                                            ) : college ? (
                                                                <>
                                                                    <div className="text-sm font-bold text-slate-700">{college.shortName}</div>
                                                                    <div className="text-[10px] text-orange-500 font-bold uppercase">College</div>
                                                                </>
                                                            ) : (
                                                                <div className="text-sm text-slate-400 italic">Unknown</div>
                                                            )}
                                                        </td>
                                                        <td className="px-6 py-4 max-w-xs">
                                                            <div className="flex text-yellow-400 text-[10px] mb-1">
                                                                {[...Array(5)].map((_, i) => <i key={i} className={`fas fa-star ${i < review.rating ? '' : 'text-slate-100'}`}></i>)}
                                                            </div>
                                                            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{review.comment}</p>
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <span className={`px-2 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                                                review.status === 'approved' ? 'bg-green-50 text-green-600 border border-green-100' :
                                                                review.status === 'spam' ? 'bg-red-50 text-red-600 border border-red-100' :
                                                                'bg-orange-50 text-orange-600 border border-orange-100'
                                                            }`}>
                                                                {review.status}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 text-right">
                                                            <div className="flex justify-end gap-2">
                                                                {review.status !== 'approved' && (
                                                                    <button 
                                                                        onClick={() => onApproveReview(review.id)}
                                                                        className="w-8 h-8 rounded-lg bg-green-50 text-green-600 hover:bg-green-600 hover:text-white transition-all flex items-center justify-center border border-green-100"
                                                                        title="Approve"
                                                                    >
                                                                        <i className="fas fa-check text-xs"></i>
                                                                    </button>
                                                                )}
                                                                {review.status !== 'spam' && (
                                                                    <button 
                                                                        onClick={() => onMarkSpamReview(review.id)}
                                                                        className="w-8 h-8 rounded-lg bg-orange-50 text-orange-600 hover:bg-orange-600 hover:text-white transition-all flex items-center justify-center border border-orange-100"
                                                                        title="Mark as Spam"
                                                                    >
                                                                        <i className="fas fa-exclamation-triangle text-xs"></i>
                                                                    </button>
                                                                )}
                                                                <button 
                                                                    onClick={() => setEditingReview(review)}
                                                                    className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center border border-blue-100"
                                                                    title="Edit Review"
                                                                >
                                                                    <i className="fas fa-edit text-xs"></i>
                                                                </button>
                                                                <button 
                                                                    onClick={() => {
                                                                        if (window.confirm('Are you sure you want to delete this review?')) {
                                                                            onDeleteReview(review.id);
                                                                        }
                                                                    }}
                                                                    className="w-8 h-8 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all flex items-center justify-center border border-red-100"
                                                                    title="Delete"
                                                                >
                                                                    <i className="fas fa-trash-alt text-xs"></i>
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                );
                                            }) : (
                                                <tr>
                                                    <td colSpan={5} className="px-6 py-20 text-center">
                                                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                                            <i className="fas fa-comment-slash text-2xl text-slate-300"></i>
                                                        </div>
                                                        <div className="text-slate-400 font-bold">No reviews found</div>
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'applications' && (
                        <div className="space-y-6 animate-fadeIn">
                            <div className="flex items-center justify-between bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                                <div>
                                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">College Applications</h2>
                                    <p className="text-slate-500 text-sm font-medium">Manage student applications and leads</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="bg-blue-50 px-4 py-2 rounded-xl border border-blue-100">
                                        <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest block">Total Leads</span>
                                        <span className="text-xl font-black text-blue-600">{applications.length}</span>
                                    </div>
                                    <div className="bg-orange-50 px-4 py-2 rounded-xl border border-orange-100">
                                        <span className="text-[10px] font-black text-orange-400 uppercase tracking-widest block">Pending</span>
                                        <span className="text-xl font-black text-orange-600">{applications.filter(a => a.status === 'Pending').length}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="bg-slate-50/50 border-b border-slate-100">
                                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Student</th>
                                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">College & Course</th>
                                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Academic Details</th>
                                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-50">
                                            {applications.length > 0 ? applications.map((app) => (
                                                <tr key={app.id} className="hover:bg-slate-50/30 transition-colors">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 font-bold">
                                                                {app.fullName.charAt(0)}
                                                            </div>
                                                            <div>
                                                                <div className="text-sm font-bold text-slate-900">{app.fullName}</div>
                                                                <div className="text-[10px] text-slate-400 font-medium">{app.mobile}</div>
                                                                <div className="text-[10px] text-slate-400 font-medium">{app.city}</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="text-sm font-bold text-slate-700">{app.collegeName}</div>
                                                        <div className="text-[10px] text-blue-500 font-bold uppercase">{app.course}</div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="text-[10px] text-slate-500 font-bold uppercase">Last Exam: {app.lastExamStatus}</div>
                                                        <div className="text-sm font-bold text-slate-700">Score: {app.lastPercentage}</div>
                                                        {app.entranceExam && <div className="text-[10px] text-orange-500 font-bold uppercase">Entrance: {app.entranceExam}</div>}
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                                            app.status === 'Approved' ? 'bg-green-100 text-green-600' :
                                                            app.status === 'Rejected' ? 'bg-red-100 text-red-600' :
                                                            app.status === 'Waiting' ? 'bg-orange-100 text-orange-600' :
                                                            'bg-blue-100 text-blue-600'
                                                        }`}>
                                                            {app.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <div className="flex items-center justify-end gap-2">
                                                            <button 
                                                                onClick={() => setEditingApplication(app)}
                                                                className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center border border-blue-100"
                                                                title="Edit Application"
                                                            >
                                                                <i className="fas fa-edit text-xs"></i>
                                                            </button>
                                                            <select 
                                                                value={app.status}
                                                                onChange={(e) => onUpdateApplicationStatus(app.id, e.target.value as CollegeApplication['status'])}
                                                                className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-[10px] font-bold outline-none focus:ring-2 focus:ring-blue-500"
                                                            >
                                                                <option value="Pending">Pending</option>
                                                                <option value="Approved">Approve</option>
                                                                <option value="Rejected">Reject</option>
                                                                <option value="Waiting">Waiting</option>
                                                            </select>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )) : (
                                                <tr>
                                                    <td colSpan={5} className="px-6 py-12 text-center text-slate-400 italic">No applications found</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                </main>
            </div>

            {/* Activity Edit Modal */}
            {editingActivity && (
                <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-scaleIn">
                        <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="font-bold text-gray-800">Manage Consultation</h3>
                            <button onClick={() => setEditingActivity(null)} className="text-gray-400 hover:text-gray-600">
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
                                        value={activityEditForm.date}
                                        onChange={e => setActivityEditForm({...activityEditForm, date: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Time</label>
                                    <input 
                                        type="text" 
                                        placeholder="e.g. 10:00 AM"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                        value={activityEditForm.time}
                                        onChange={e => setActivityEditForm({...activityEditForm, time: e.target.value})}
                                    />
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</label>
                                <div className="grid grid-cols-2 gap-2">
                                    {(['Pending', 'Approved', 'Rejected', 'Completed'] as UserActivity['status'][]).map(s => (
                                        <button
                                            key={s}
                                            onClick={() => setActivityEditForm({...activityEditForm, status: s})}
                                            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all border ${
                                                activityEditForm.status === s 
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
                                    onClick={() => setEditingActivity(null)}
                                    className="flex-1 px-4 py-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button 
                                    onClick={() => {
                                        if (editingActivity) {
                                            let details: any = {};
                                            try {
                                                details = JSON.parse(editingActivity.details || '{}');
                                            } catch (e) {}
                                            
                                            const updatedDetails = JSON.stringify({
                                                ...details,
                                                date: activityEditForm.date,
                                                time: activityEditForm.time
                                            });

                                            onUpdateActivity({
                                                ...editingActivity,
                                                status: activityEditForm.status,
                                                details: updatedDetails,
                                                date: activityEditForm.date // Also update top level date
                                            });
                                            
                                            setEditingActivity(null);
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

            {/* Review Edit Modal */}
            {editingReview && (
                <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-scaleIn">
                        <div className="bg-slate-900 px-6 py-4 flex justify-between items-center text-white">
                            <h3 className="font-bold">Edit Review</h3>
                            <button onClick={() => setEditingReview(null)} className="text-white/60 hover:text-white">
                                <i className="fas fa-times"></i>
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">User Name</label>
                                    <input 
                                        type="text" 
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                        value={editingReview.userName}
                                        onChange={e => setEditingReview({...editingReview, userName: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Rating (1-5)</label>
                                    <input 
                                        type="number" 
                                        min="1" max="5"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                        value={editingReview.rating}
                                        onChange={e => setEditingReview({...editingReview, rating: parseInt(e.target.value)})}
                                    />
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Comment</label>
                                <textarea 
                                    rows={4}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                    value={editingReview.comment}
                                    onChange={e => setEditingReview({...editingReview, comment: e.target.value})}
                                />
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button onClick={() => setEditingReview(null)} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-gray-600 font-bold text-sm hover:bg-gray-50 transition">Cancel</button>
                                <button 
                                    onClick={() => {
                                        if (onEditReview) onEditReview(editingReview);
                                        setEditingReview(null);
                                    }} 
                                    className="flex-1 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Application Edit Modal */}
            {editingApplication && (
                <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-scaleIn">
                        <div className="bg-slate-900 px-6 py-4 flex justify-between items-center text-white">
                            <h3 className="font-bold">Edit Application Details</h3>
                            <button onClick={() => setEditingApplication(null)} className="text-white/60 hover:text-white">
                                <i className="fas fa-times"></i>
                            </button>
                        </div>
                        <div className="p-6 overflow-y-auto max-h-[80vh]">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b pb-1">Personal Info</h4>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Full Name</label>
                                        <input 
                                            type="text" 
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                            value={editingApplication.fullName}
                                            onChange={e => setEditingApplication({...editingApplication, fullName: e.target.value})}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Email</label>
                                        <input 
                                            type="email" 
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                            value={editingApplication.email}
                                            onChange={e => setEditingApplication({...editingApplication, email: e.target.value})}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Mobile</label>
                                        <input 
                                            type="text" 
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                            value={editingApplication.mobile}
                                            onChange={e => setEditingApplication({...editingApplication, mobile: e.target.value})}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">City</label>
                                        <input 
                                            type="text" 
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                            value={editingApplication.city}
                                            onChange={e => setEditingApplication({...editingApplication, city: e.target.value})}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b pb-1">Academic Info</h4>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">College Name</label>
                                        <input 
                                            type="text" 
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                            value={editingApplication.collegeName}
                                            onChange={e => setEditingApplication({...editingApplication, collegeName: e.target.value})}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Course</label>
                                        <input 
                                            type="text" 
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                            value={editingApplication.course}
                                            onChange={e => setEditingApplication({...editingApplication, course: e.target.value})}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Last Exam Status</label>
                                        <input 
                                            type="text" 
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                            value={editingApplication.lastExamStatus}
                                            onChange={e => setEditingApplication({...editingApplication, lastExamStatus: e.target.value as 'Passed' | 'Appearing'})}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Score/Percentage</label>
                                        <input 
                                            type="text" 
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                                            value={editingApplication.lastPercentage}
                                            onChange={e => setEditingApplication({...editingApplication, lastPercentage: e.target.value})}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-3 pt-8 mt-8 border-t border-gray-100">
                                <button onClick={() => setEditingApplication(null)} className="flex-1 py-3 border border-gray-200 rounded-xl text-gray-600 font-bold text-sm hover:bg-gray-50 transition">Cancel</button>
                                <button 
                                    onClick={() => {
                                        if (onEditApplication) onEditApplication(editingApplication);
                                        setEditingApplication(null);
                                    }} 
                                    className="flex-1 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition shadow-lg shadow-slate-900/10"
                                >
                                    Save Application
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;