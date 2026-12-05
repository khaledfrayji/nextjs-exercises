import CourseCard from '@/components/CourseCard'
import {courses} from '@/lib/courses'
import React from 'react'

const page = () => {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-12">
      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Courses</h1>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400">
          {courses.length} courses available
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course)=>(
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </main>
  )
}

export default page
