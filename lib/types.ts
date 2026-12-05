export type Level = "Beginner" | "Intermediate" | "Advanced"

export type Course = {
    id: number;
    title: string;
    instructor: string;
    hours: number;
    isFree: boolean;
    level: Level;
    description?: string;
    likes: number;
 }