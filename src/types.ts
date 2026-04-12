export interface Course {
    title: string;
    subtitle: string;
    icon: string;
    color: string;
    bg: string;
    count: number;
}

export type CourseCategory = 
    | "PG Courses" 
    | "Executive Education" 
    | "Doctorate/Ph.D." 
    | "UG Courses" 
    | "Job Guarantee" 
    | "Study Abroad";

export interface SEOData {
    metaTitle: string;
    metaDescription: string;
    slug: string;
    keywords: string;
}

export interface University {
    id: string | number;
    name: string;
    shortName: string;
    fullTitle: string;
    location: string;
    accreditation: string;
    course: string;
    fees: string;
    rating: string;
    reviews: number;
    tag?: string;
    imageUrl: string;
    logoUrl: string;
    color: string;
    cvScore: string;
    // Extended fields
    featured?: boolean;
    popularityScore?: number;
    feesNumeric?: number;
    valueRating?: number;
    facultyRating?: number;
    placementRating?: number;
    averagePackage?: number;
    infrastructureRating?: number;
    campusLifeRating?: number;
    brochureUrl?: string;
    overallRating?: number;
    specialization?: string[];
    credential?: string;
    courseLevel?: string;
    modeOfStudy?: string;
    ownership?: string;
    examsAccepted?: string[];
    // Detailed Content Fields
    aboutContent?: string;
    coursesContent?: string;
    admissionContent?: string;
    cutOffContent?: string;
    placementContent?: string;
    rankingContent?: string;
    scholarshipContent?: string;
    facultyContent?: string;
    newsContent?: string;
    hostelContent?: string;
    qaContent?: string;
    compareContent?: string;
    // SEO
    seo?: SEOData;
    // Publishing
    status?: 'published' | 'draft';
}

export interface Review {
    id: string | number;
    mentorId?: string | number;
    collegeId?: string | number;
    userName: string;
    userAvatar?: string;
    rating: number;
    comment: string;
    date: string;
    status: 'pending' | 'approved' | 'spam';
}

export interface Mentor {
    id: string | number;
    name: string;
    role: string;
    education: string;
    experience: string;
    rating: string;
    image: string;
    language?: string;
    expertise?: string;
    about?: string;
}

export interface NewsItem {
    id: string | number;
    title: string;
    desc: string;
    source: string;
    sourceLogo?: string;
    image: string;
    sourceColor?: string;
    author?: {
        name: string;
        avatar: string;
        role?: string;
    };
    // SEO
    seo?: SEOData;
    // Publishing
    status?: 'published' | 'draft';
}

export type UserRole = 'admin' | 'university_manager' | 'news_author' | 'data_analyst' | 'student' | 'mentor';

export interface User {
    id?: string | number;
    name: string;
    email: string;
    phone: string;
    avatar: string;
    password?: string;
    joinedDate?: string;
    city?: string;
    role?: UserRole;
    mentorId?: number;
}

export interface UserActivity {
    id: string | number;
    userId?: string | number;
    type: 'application' | 'brochure' | 'consultation' | 'contact' | 'job_application';
    title: string;
    date: string;
    status: 'Pending' | 'Completed' | 'Downloaded' | 'Viewed' | 'Approved' | 'Rejected';
    details?: string;
    userName?: string;
    userEmail?: string;
    userPhone?: string;
    userCity?: string;
    timestamp?: string;
}

export interface CollegeApplication {
    id: string | number;
    userId: string | number;
    collegeId: string | number;
    collegeName: string;
    fullName: string;
    email: string;
    fathersName: string;
    city: string;
    address: string;
    pincode: string;
    mobile: string;
    lastPercentage: string;
    course: string;
    lastExamStatus: 'Passed' | 'Appearing';
    entranceExam: string;
    status: 'Pending' | 'Approved' | 'Rejected' | 'Waiting';
    date: string;
    timestamp: string;
}

export interface AdminActivity {
    id: string | number;
    userId: string | number;
    action: 'create' | 'update' | 'delete' | 'export' | 'settings';
    target: 'university' | 'news' | 'user' | 'seo' | 'report' | 'settings';
    description: string;
    date: string;
    timestamp: string;
}

export interface SEOSettings {
    page: string;
    title: string;
    description: string;
}

export interface LinkItem {
    id: number;
    label: string;
    url: string;
    icon?: string;
    badge?: string;
    badgeColor?: string; // e.g. 'bg-red-500'
    className?: string; // Custom Tailwind classes
    subLabel?: string; // For things like "Amity Online" short text
}

export interface MegaMenuColumn {
    id: number;
    title: string;
    links: LinkItem[];
}

export interface Coupon {
    id: string | number;
    code: string;
    description: string;
    discount: string;
    expiryDate: string;
    status: 'active' | 'expired';
}

export interface FeatureItem {
    id: string | number;
    title: string;
    description: string;
    icon: string;
    color: string;
}

export interface SocialExperimentItem {
    id: string | number;
    title: string;
    videoUrl: string;
    thumbnail: string;
    views: string;
    date: string;
}

export interface AppItem {
    id: string | number;
    name: string;
    description: string;
    logo: string;
    downloadUrl: string;
    rating: string;
}

export interface YoutubeLinkItem {
    id: string | number;
    title: string;
    url: string;
    thumbnail: string;
}

export interface NewItem {
    id: string | number;
    title: string;
    link: string;
    date: string;
    badge?: string;
}

export interface StaticPage {
    id: string | number;
    slug: string;
    title: string;
    content: string;
    lastUpdated: string;
    status: 'published' | 'draft';
}

export interface AppNotification {
    id: string | number;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error' | 'promotion';
    scheduledTime: string; // ISO string
    isSent: boolean;
    link?: string;
    icon?: string;
}

export interface HeroStat {
    label: string;
    value: string;
    icon: string;
    color?: string;
    isBrand?: boolean;
}

export interface HeroSettings {
    title: string;
    subtitle: string;
    badgeText: string;
    buttonText: string;
    buttonLink: string;
    secondaryButtonText: string;
    secondaryButtonLink: string;
    bannerImage: string;
    stats: HeroStat[];
    brands: { name: string; logo: string }[];
}

export interface Partner {
    name: string;
    logo?: string;
}

export interface SliderItem {
    id: number;
    title: string;
    subtitle?: string;
    buttonText?: string;
    buttonLink?: string;
    bgGradient: string;
    icon?: string;
    image?: string;
    badge?: string;
}

export interface SiteSettings {
    headerTopLinks: LinkItem[];
    headerMoreLinks: LinkItem[];
    footerQuickLinks: LinkItem[];
    footerSocialLinks: LinkItem[];
    exploreProgramColumns: MegaMenuColumn[];
    topUniversities: LinkItem[];
    hero?: HeroSettings;
    contactPhone?: string;
    contactNumbers?: { id: string; label: string; number: string }[];
    bottomNavLinks?: LinkItem[];
    coursesData?: Record<string, Course[]>;
    partners?: Partner[];
    sliderItems?: SliderItem[];
    siteName?: string;
    logoUrl?: string;
}
