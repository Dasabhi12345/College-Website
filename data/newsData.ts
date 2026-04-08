import { NewsItem } from '../types';

export const newsItems: NewsItem[] = [
    { 
        id: 1, 
        title: "How Admission Dunia is Cracking The Chaos in India's Digital Higher Education", 
        desc: "Admission Dunia is revolutionizing the online education landscape by bringing transparency and trust to the admission process.", 
        source: "Inc42", 
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", 
        sourceLogo: "https://inc42.com/wp-content/uploads/2019/03/Inc42-Logo.jpg",
        author: {
            name: "Nikhil Subramaniam",
            avatar: "https://randomuser.me/api/portraits/men/32.jpg",
            role: "Senior Editor"
        }
    },
    { 
        id: 2, 
        title: "Admission Dunia's edtech revolution hits JioHotstar's 'Brands of Tomorrow'", 
        desc: "Recognized for its innovative approach to simplifying college admissions and empowering students with AI-driven insights.", 
        source: "APN NEWS", 
        image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", 
        sourceColor: "text-red-600",
        author: {
            name: "Riya Sen",
            avatar: "https://randomuser.me/api/portraits/women/44.jpg",
            role: "Tech Journalist"
        }
    },
    { 
        id: 3, 
        title: "Admission Dunia: Amazon of Online Education", 
        desc: "Creating a one-stop marketplace for students to find their perfect online university, compare courses, and get expert guidance.", 
        source: "YOURSTORY", 
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", 
        sourceColor: "text-orange-500",
        author: {
            name: "Amit Jain",
            avatar: "https://randomuser.me/api/portraits/men/86.jpg",
            role: "Startup Analyst"
        }
    },
    { 
        id: 4, 
        title: "Women's enrolment in AI & ML programs rises by 4 times, says report", 
        desc: "A significant shift in gender diversity within tech education observed across online platforms, with tier-2 cities leading the charge.", 
        source: "The Economic Times", 
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", 
        sourceColor: "text-black font-serif",
        author: {
            name: "Sonia Rao",
            avatar: "https://randomuser.me/api/portraits/women/68.jpg",
            role: "Education Reporter"
        }
    },
    { 
        id: 5, 
        title: "The Future of Online Degrees in India 2025", 
        desc: "Experts discuss the rising validity and acceptance of online certifications by top employers and the role of UGC policies.", 
        source: "Forbes India", 
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", 
        sourceColor: "text-blue-600",
        author: {
            name: "Vikram Chandra",
            avatar: "https://randomuser.me/api/portraits/men/45.jpg",
            role: "Contributor"
        }
    },
];