import { Review } from '../types';

export const initialReviews: Review[] = [
    {
        id: 1,
        mentorId: 1,
        userName: "John Doe",
        rating: 5,
        comment: "The session was incredibly helpful. Rohit provided clear guidance on university selection.",
        date: "2026-04-01",
        status: 'approved'
    },
    {
        id: 2,
        mentorId: 1,
        userName: "Alice Smith",
        rating: 4,
        comment: "Very professional and knowledgeable. Helped me understand the MBA application process.",
        date: "2026-04-02",
        status: 'approved'
    },
    {
        id: 3,
        mentorId: 2,
        userName: "Bob Johnson",
        rating: 5,
        comment: "Sakshi is the best! Her insights into M.Com courses were exactly what I needed.",
        date: "2026-04-03",
        status: 'approved'
    },
    {
        id: 4,
        collegeId: 1,
        userName: "Rahul Verma",
        rating: 5,
        comment: "Amity University has excellent online infrastructure. The LMS is very user-friendly.",
        date: "2026-04-05",
        status: 'approved'
    },
    {
        id: 5,
        collegeId: 2,
        userName: "Sneha Kapoor",
        rating: 4,
        comment: "Jain University's MBA program is quite rigorous but very rewarding. Highly recommended.",
        date: "2026-04-06",
        status: 'approved'
    }
];
