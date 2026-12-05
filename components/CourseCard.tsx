import React from 'react'
import {Course} from "@/lib/types"
import LikeButton from './LikeButton';
import EnrollButton from './EnrollButton';

type CourseCardProps ={
    course: Course;
}

const levelStyles = {
  Beginner: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  Intermediate: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
  Advanced: "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
}

const CourseCard = ({course}: CourseCardProps) => {
  return (
    <div className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${levelStyles[course.level]}`}>
          {course.level}
        </span>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            course.isFree
              ? "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"
              : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
          }`}
        >
          {course.isFree ? "Free" : "Paid"}
        </span>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold leading-snug">{course.title}</h2>
        {course.description && (
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {course.description}
          </p>
        )}
      </div>

      <div className="mt-auto flex flex-col gap-4 border-t border-zinc-100 pt-4 dark:border-zinc-800">
        <div className="flex items-center justify-between text-sm text-zinc-500 dark:text-zinc-400">
          <p>
            Instructor: <span className="font-medium text-zinc-800 dark:text-zinc-200">{course.instructor}</span>
          </p>
          <p>{course.hours} hrs</p>
        </div>

        <div className="flex items-start gap-3">
          <LikeButton initialLikes={course.likes}/>
          <div className="flex-1">
            <EnrollButton courseTitle={course.title}/>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseCard
