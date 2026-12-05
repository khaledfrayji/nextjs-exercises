"use client"

import { useState } from "react"

import React from 'react'
type EnrollButtonProps ={
    courseTitle: string;
}
const EnrollButton = ({courseTitle} : EnrollButtonProps) => {
    const [isEnrolled, SetIsEnrolled] = useState<boolean>(false)
  return (
    <div className="flex flex-col gap-3">
        <button
            onClick={() => SetIsEnrolled(!isEnrolled)}
            aria-pressed={isEnrolled}
            className={`w-full cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:scale-[0.98] dark:focus-visible:ring-offset-zinc-900 ${
                isEnrolled
                    ? "border border-zinc-300 bg-transparent text-zinc-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-rose-500/40 dark:hover:bg-rose-500/10 dark:hover:text-rose-300"
                    : "bg-blue-600 text-white shadow-sm hover:bg-blue-700 hover:shadow-md dark:bg-blue-500 dark:hover:bg-blue-400"
            }`}
        >
            {isEnrolled ? "Unenroll" : "Enroll"}
        </button>

        {isEnrolled && (
            <p className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                <span aria-hidden="true">✓</span>
                <span>You are enrolled in <span className="font-semibold">{courseTitle}</span></span>
            </p>
        )}
    </div>
  )
}

export default EnrollButton
