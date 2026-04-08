import { University } from '../types';

export const initialUniversities: University[] = [
    {
        id: 1, name: "IIMA", fullTitle: "Indian Institute of Management", shortName: "IIMA", location: "Ahmedabad, Gujarat", accreditation: "UGC", course: "MBA/PGDM", fees: "₹ 27.50 Lacs", rating: "4.8", reviews: 580, imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", logoUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/e/eb/Indian_Institute_of_Management_Ahmedabad_Logo.svg/1200px-Indian_Institute_of_Management_Ahmedabad_Logo.svg.png", color: "text-blue-900", cvScore: "10",
        featured: true, popularityScore: 98, feesNumeric: 2750000, valueRating: 4.5, facultyRating: 4.9, placementRating: 5.0, averagePackage: 32.8, infrastructureRating: 4.7, campusLifeRating: 4.6, overallRating: 4.8,
        specialization: ["Marketing", "Finance", "HR"], credential: "Degree", courseLevel: "PG", modeOfStudy: "Regular", ownership: "Government", examsAccepted: ["CAT", "GMAT"]
    },
    {
        id: 2, name: "Chandigarh University", fullTitle: "Chandigarh University (CU)", shortName: "CU", location: "Mohali, Punjab", accreditation: "NAAC A+", course: "Online MBA", fees: "₹ 1.50 Lacs", rating: "4.5", reviews: 420, imageUrl: "https://images.unsplash.com/photo-1592280771190-3e2e4d50325f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", logoUrl: "", color: "text-red-600", cvScore: "9.6",
        featured: true, popularityScore: 95, feesNumeric: 150000, valueRating: 4.6, facultyRating: 4.5, placementRating: 4.4, averagePackage: 8.5, infrastructureRating: 4.8, campusLifeRating: 4.7, overallRating: 4.5,
        specialization: ["General", "Business Analytics"], credential: "Degree", courseLevel: "PG", modeOfStudy: "Online", ownership: "Private", examsAccepted: ["CUCET"]
    },
    {
        id: 3, name: "Jain University", fullTitle: "Jain (Deemed-to-be University)", shortName: "JAIN", location: "Bangalore, Karnataka", accreditation: "NAAC A++", course: "Online MCA", fees: "₹ 1.20 Lacs", rating: "4.3", reviews: 310, imageUrl: "https://images.unsplash.com/photo-1595113316349-9fa4eb24f884?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", logoUrl: "", color: "text-green-600", cvScore: "9.4",
        featured: false, popularityScore: 92, feesNumeric: 120000, valueRating: 4.4, facultyRating: 4.3, placementRating: 4.2, averagePackage: 6.5, infrastructureRating: 4.5, campusLifeRating: 4.4, overallRating: 4.3,
        specialization: ["Cloud Computing", "AI"], credential: "Degree", courseLevel: "PG", modeOfStudy: "Online", ownership: "Private", examsAccepted: ["None"]
    },
    {
        id: 4, name: "Amity University", fullTitle: "Amity University Online", shortName: "AMITY", location: "Noida, Uttar Pradesh", accreditation: "NAAC A+", course: "Online BBA", fees: "₹ 2.50 Lacs", rating: "4.4", reviews: 500, imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", logoUrl: "", color: "text-yellow-500", cvScore: "9.5",
        featured: true, popularityScore: 94, feesNumeric: 250000, valueRating: 4.2, facultyRating: 4.4, placementRating: 4.5, averagePackage: 5.5, infrastructureRating: 4.8, campusLifeRating: 4.6, overallRating: 4.4,
        specialization: ["Management"], credential: "Degree", courseLevel: "UG", modeOfStudy: "Online", ownership: "Private", examsAccepted: ["None"]
    },
    {
        id: 5, name: "Manipal University", fullTitle: "Manipal University Jaipur", shortName: "MUJ", location: "Jaipur, Rajasthan", accreditation: "NAAC A+", course: "Online B.Com", fees: "₹ 99,000", rating: "4.6", reviews: 200, imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", logoUrl: "", color: "text-orange-500", cvScore: "9.3",
        featured: false, popularityScore: 90, feesNumeric: 99000, valueRating: 4.7, facultyRating: 4.6, placementRating: 4.3, averagePackage: 4.5, infrastructureRating: 4.7, campusLifeRating: 4.5, overallRating: 4.6,
        specialization: ["Accounting"], credential: "Degree", courseLevel: "UG", modeOfStudy: "Online", ownership: "Private", examsAccepted: ["None"]
    },
    {
        id: 6, name: "LPU Online", fullTitle: "Lovely Professional University", shortName: "LPU", location: "Jalandhar, Punjab", accreditation: "UGC-DEB", course: "Online MBA", fees: "₹ 1.10 Lacs", rating: "4.1", reviews: 150, imageUrl: "https://images.unsplash.com/photo-1592280771190-3e2e4d50325f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", logoUrl: "", color: "text-pink-600", cvScore: "9.1",
        featured: false, popularityScore: 88, feesNumeric: 110000, valueRating: 4.5, facultyRating: 4.1, placementRating: 4.0, averagePackage: 5.0, infrastructureRating: 4.6, campusLifeRating: 4.2, overallRating: 4.1,
        specialization: ["HR", "Marketing"], credential: "Degree", courseLevel: "PG", modeOfStudy: "Online", ownership: "Private", examsAccepted: ["None"]
    },
    {
        id: 7, name: "IGNOU", fullTitle: "Indira Gandhi National Open University", shortName: "IGNOU", location: "New Delhi", accreditation: "NAAC A++", course: "MA / M.Com", fees: "₹ 15,000", rating: "3.9", reviews: 1200, imageUrl: "https://images.unsplash.com/photo-1590012314607-cda9d9b699ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", logoUrl: "", color: "text-blue-500", cvScore: "8.5",
        featured: false, popularityScore: 85, feesNumeric: 15000, valueRating: 4.8, facultyRating: 3.5, placementRating: 3.0, averagePackage: 3.5, infrastructureRating: 3.8, campusLifeRating: 3.0, overallRating: 3.9,
        specialization: ["Various"], credential: "Degree", courseLevel: "PG", modeOfStudy: "Distance", ownership: "Government", examsAccepted: ["None"]
    },
    {
        id: 8, name: "NMIMS Global", fullTitle: "NMIMS Global Access School for Continuing Education", shortName: "NMIMS", location: "Mumbai, Maharashtra", accreditation: "UGC-DEB, NAAC A+", course: "Online MBA", fees: "₹ 1.44 Lacs", rating: "4.7", reviews: 650, imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", logoUrl: "", color: "text-red-700", cvScore: "9.7",
        featured: true, popularityScore: 96, feesNumeric: 144000, valueRating: 4.6, facultyRating: 4.8, placementRating: 4.7, averagePackage: 10.5, infrastructureRating: 4.9, campusLifeRating: 4.5, overallRating: 4.7,
        specialization: ["Finance", "Marketing", "Operations"], credential: "Degree", courseLevel: "PG", modeOfStudy: "Online", ownership: "Private", examsAccepted: ["None"]
    }
];