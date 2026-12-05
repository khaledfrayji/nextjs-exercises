import { Course } from "@/lib/types"

export const courses: Course[] = [
    {
        id: 1,
        title: "Next.js Fundamentals",
        instructor: "Sarah Johnson",
        hours: 8,
        isFree: true,
        level: "Beginner",
        likes: 245,
        description: "Learn the basics of Next.js: routing, layouts, and server components.",
    },
    {
        id: 2,
        title: "TypeScript for React Developers",
        instructor: "Omar Haddad",
        hours: 12,
        isFree: false,
        level: "Intermediate",
        likes: 132,
        description: "Type your React components, hooks, and props with confidence.",
    },
    {
        id: 3,
        title: "Advanced Data Fetching & Caching",
        instructor: "Lina Chen",
        hours: 15,
        isFree: false,
        level: "Advanced",
        likes: 87,
    },
]
